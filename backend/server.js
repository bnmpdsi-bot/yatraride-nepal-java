
require("dotenv").config();

const express = require("express");
const path = require("path");
const db = require("./database/db");
const SQLiteSessionStore = require("./database/session-store");

const session = require("express-session");
const bcrypt = require("bcrypt");
const rateLimit = require("express-rate-limit");
const { csrfSync } = require("csrf-sync");
const app = express();
const PORT = 3000;

// Parse JSON requests
app.use(express.json());


// Session configuration
app.use(session({
    store: new SQLiteSessionStore(),
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
       secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 1000 * 60 * 60
    }
}));



// Check whether an administrator is logged in
function requireAdmin(req, res, next) {
    if (!req.session.admin) {
        return res.status(401).json({
            error: "Please log in as administrator."
        });
    }

    next();
}
const adminLoginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    limit: 5,                 // Maximum 5 attempts
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        error: "Too many login attempts. Please try again in 15 minutes."
    }
});

const {
    generateToken,
    csrfSynchronisedProtection
} = csrfSync();



app.get("/api/csrf-token", (req, res) => {
    res.json({
        token: generateToken(req)
    });
});


// Admin login API
app.post("/api/admin/login", adminLoginLimiter, csrfSynchronisedProtection, async (req, res) => {
    try {
        const { username, password } = req.body;

        if (
            typeof username !== "string" ||
            typeof password !== "string" ||
            !process.env.ADMIN_PASSWORD_HASH
        ) {
            return res.status(400).json({
                error: "Please provide valid login details."
            });
        }

        const usernameMatches =
            username === process.env.ADMIN_USERNAME;

        const passwordMatches =
            await bcrypt.compare(
                password,
                process.env.ADMIN_PASSWORD_HASH
            );

        if (!usernameMatches || !passwordMatches) {
            return res.status(401).json({
                error: "Incorrect username or password."
            });
        }

        // Create a fresh session after successful login
        req.session.regenerate((error) => {
            if (error) {
                console.error("Session error:", error);

                return res.status(500).json({
                    error: "Unable to create login session."
                });
            }

            req.session.admin = true;

            req.session.save((saveError) => {
                if (saveError) {
                    console.error("Session save error:", saveError);

                    return res.status(500).json({
                        error: "Unable to save login session."
                    });
                }

                res.json({
                    message: "Admin login successful!"
                });
            });
        });

    } catch (error) {
        console.error("Login error:", error);

        res.status(500).json({
            error: "Login failed."
        });
    }
});

// Check login status
app.get("/api/admin/session", (req, res) => {
    res.json({
        authenticated: Boolean(req.session.admin)
    });
});

// Admin logout API
app.post("/api/admin/logout", csrfSynchronisedProtection, (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            return res.status(500).json({
                error: "Unable to log out."
            });
        }

        res.clearCookie("connect.sid");

        res.json({
            message: "Logged out successfully."
        });
    });
});

// Protect the admin dashboard page
app.get("/admin.html", requireAdmin, (req, res) => {
    res.sendFile(path.join(__dirname, "..", "admin.html"));
});

// Serve frontend files from the main project folder
app.use(express.static(path.join(__dirname, "..")));

// Test API route
app.get("/api/test", (req, res) => {
    res.json({
        message: "YatraRide Nepal Backend is connected!"
    });
});



// Create a new booking

// Create a new booking
app.post("/api/bookings", (req, res) => {
    try {
        const {
            customer_name,
            phone,
            destination,
            pickup_location,
            travel_date,
            duration_days,
            total_amount
        } = req.body;

        // Validate text fields
        if (
            typeof customer_name !== "string" ||
            typeof phone !== "string" ||
            typeof destination !== "string" ||
            typeof pickup_location !== "string" ||
            typeof travel_date !== "string"
        ) {
            return res.status(400).json({
                error: "Please provide valid booking information."
            });
        }

        const name = customer_name.trim();
        const phoneNumber = phone.trim();
        const destinationName = destination.trim();
        const pickup = pickup_location.trim();
        const date = travel_date.trim();

        // Validate phone number
        const validPhone = /^\+?[0-9\s-]{7,20}$/.test(phoneNumber);

        // Validate date format and actual calendar date
        const validDate =
            /^\d{4}-\d{2}-\d{2}$/.test(date) &&
            !Number.isNaN(Date.parse(date)) &&
            new Date(date).toISOString().slice(0, 10) === date;

        // Validate all booking information
        if (
            name.length < 2 ||
            name.length > 100 ||
            !validPhone ||
            destinationName.length < 2 ||
            destinationName.length > 100 ||
            pickup.length < 2 ||
            pickup.length > 100 ||
            !validDate ||
            !Number.isInteger(duration_days) ||
            duration_days < 1 ||
            duration_days > 365 ||
            typeof total_amount !== "number" ||
            !Number.isFinite(total_amount) ||
            total_amount < 0 ||
            total_amount > 100000000
        ) {
            return res.status(400).json({
                error: "Please provide valid booking information."
            });
        }

        // Save booking in SQLite
        const result = db.prepare(`
            INSERT INTO bookings (
                customer_name,
                phone,
                destination,
                pickup_location,
                travel_date,
                duration_days,
                total_amount
            )
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `).run(
            name,
            phoneNumber,
            destinationName,
            pickup,
            date,
            duration_days,
            total_amount
        );

        res.status(201).json({
            message: "Booking saved successfully!",
            bookingId: result.lastInsertRowid
        });

    } catch (error) {
        console.error("Booking error:", error);

        res.status(500).json({
            error: "Unable to save booking."
        });
    }
});



// Get all bookings
app.get("/api/bookings", requireAdmin, (req, res) => {
    try {
        const bookings = db.prepare(
            "SELECT * FROM bookings ORDER BY created_at DESC"
        ).all();

        res.json(bookings);

    } catch (error) {
        console.error("Error fetching bookings:", error);

        res.status(500).json({
            error: "Unable to retrieve bookings."
        });
    }
});


 // Update booking status
app.put("/api/bookings/:id/status", requireAdmin, csrfSynchronisedProtection, (req, res) => {
    try {
        const bookingId = Number(req.params.id);
        const { booking_status } = req.body;

        const allowedStatuses = ["Pending", "Confirmed", "Cancelled"];

        if (
            !Number.isInteger(bookingId) ||
            bookingId < 1 ||
            !allowedStatuses.includes(booking_status)
        ) {
            return res.status(400).json({
                error: "Invalid booking ID or booking status."
            });
        }

        const result = db.prepare(`
            UPDATE bookings
            SET booking_status = ?
            WHERE id = ?
        `).run(booking_status, bookingId);

        if (result.changes === 0) {
            return res.status(404).json({
                error: "Booking not found."
            });
        }

        res.json({
            message: "Booking status updated successfully!"
        });

    } catch (error) {
        console.error("Booking update error:", error);

        res.status(500).json({
            error: "Unable to update booking status."
        });
    }
});


 // Delete a booking
app.delete("/api/bookings/:id", requireAdmin, csrfSynchronisedProtection, (req, res) => {
    try {
        const bookingId = Number(req.params.id);

        if (!Number.isInteger(bookingId) || bookingId < 1) {
            return res.status(400).json({
                error: "Invalid booking ID."
            });
        }

        const result = db.prepare(
            "DELETE FROM bookings WHERE id = ?"
        ).run(bookingId);

        if (result.changes === 0) {
            return res.status(404).json({
                error: "Booking not found."
            });
        }

        res.json({
            message: "Booking deleted successfully!"
        });

    } catch (error) {
        console.error("Booking deletion error:", error);

        res.status(500).json({
            error: "Unable to delete booking."
        });
    }
});


 // Search bookings
app.get("/api/bookings/search", requireAdmin, (req, res) => {
    try {
        const search = req.query.q;

        if (!search || !search.trim()) {
            return res.status(400).json({
                error: "Please enter a search term."
            });
        }

        const keyword = `%${search.trim()}%`;

        const bookings = db.prepare(`
            SELECT * FROM bookings
            WHERE customer_name LIKE ?
               OR phone LIKE ?
               OR destination LIKE ?
            ORDER BY created_at DESC
        `).all(keyword, keyword, keyword);

        res.json(bookings);

    } catch (error) {
        console.error("Booking search error:", error);

        res.status(500).json({
            error: "Unable to search bookings."
        });
    }
});


// Start server
const server = app.listen(PORT, () => {
    console.log(`YatraRide Nepal running at http://localhost:${PORT}`);
});

// Handle server startup errors
server.on("error", (error) => {
    if (error.code === "EADDRINUSE") {
        console.error(`Port ${PORT} is already in use.`);
    } else {
        console.error("Server startup error:", error);
    }

    process.exit(1);
});
