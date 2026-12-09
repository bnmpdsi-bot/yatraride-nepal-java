package np.yatraride;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.ConnectionCallback;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.nio.charset.StandardCharsets;
import java.nio.file.Path;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;
import java.time.LocalDate;
import java.time.format.DateTimeParseException;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

@RestController
public class ApiController {

    private final JdbcTemplate jdbc;
    private final PasswordEncoder passwordEncoder;
    private final SecureRandom secureRandom = new SecureRandom();
    private final Map<String, LoginWindow> loginWindows = new ConcurrentHashMap<>();

    @Value("${yatraride.frontend-dir:..}")
    private String frontendDirectory;

    @Value("${ADMIN_USERNAME:}")
private String adminUsername;

@Value("${ADMIN_PASSWORD_HASH:}")
private String adminPasswordHash;

    public ApiController(JdbcTemplate jdbc, PasswordEncoder passwordEncoder) {
        this.jdbc = jdbc;
        this.passwordEncoder = passwordEncoder;
    }

    private record LoginWindow(long startedAt, int attempts) {}
    private record BookingRequest(
        String customer_name,
        String phone,
        String destination,
        String pickup_location,
        String travel_date,
        Integer duration_days,
        Double total_amount
    ) {}

    private ResponseEntity<Map<String, String>> error(HttpStatus status, String message) {
        return ResponseEntity.status(status).body(Map.of("error", message));
    }

    private boolean isAdmin(HttpServletRequest request) {
        HttpSession session = request.getSession(false);
        return session != null && Boolean.TRUE.equals(session.getAttribute("admin"));
    }

    private boolean validCsrf(HttpServletRequest request) {
        HttpSession session = request.getSession(false);
        if (session == null) return false;
        String expected = (String) session.getAttribute("csrfToken");
        String supplied = request.getHeader("x-csrf-token");
        if (expected == null || supplied == null) return false;
        return MessageDigest.isEqual(
            expected.getBytes(StandardCharsets.UTF_8),
            supplied.getBytes(StandardCharsets.UTF_8)
        );
    }

    private String newToken() {
        byte[] bytes = new byte[32];
        secureRandom.nextBytes(bytes);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
    }

    @GetMapping("/api/csrf-token")
    public Map<String, String> csrfToken(HttpServletRequest request) {
        HttpSession session = request.getSession(true);
        String token = (String) session.getAttribute("csrfToken");
        if (token == null) {
            token = newToken();
            session.setAttribute("csrfToken", token);
        }
        return Map.of("token", token);
    }

    @PostMapping("/api/admin/login")
    public ResponseEntity<?> login(
        @RequestBody Map<String, Object> body,
        HttpServletRequest request
    ) {
        if (!validCsrf(request)) {
            return error(HttpStatus.FORBIDDEN, "Invalid CSRF token. Refresh the page and try again.");
        }

        String ip = request.getRemoteAddr();
        long now = System.currentTimeMillis();
        LoginWindow window = loginWindows.compute(ip, (key, old) -> {
            if (old == null || now - old.startedAt() >= 15 * 60 * 1000L) {
                return new LoginWindow(now, 1);
            }
            return new LoginWindow(old.startedAt(), old.attempts() + 1);
        });

        if (window.attempts() > 5) {
            return error(HttpStatus.TOO_MANY_REQUESTS,
                "Too many login attempts. Please try again in 15 minutes.");
        }

        Object usernameValue = body.get("username");
        Object passwordValue = body.get("password");
        String expectedUsername = adminUsername;
        String passwordHash = adminPasswordHash;

        if (!(usernameValue instanceof String username)
            || !(passwordValue instanceof String password)
            || expectedUsername == null || passwordHash == null || passwordHash.isBlank()) {
            return error(HttpStatus.BAD_REQUEST, "Please provide valid login details.");
        }

        boolean usernameMatches = username.equals(expectedUsername);
        boolean passwordMatches;
        try {
            passwordMatches = passwordEncoder.matches(password, passwordHash);
        } catch (IllegalArgumentException ex) {
            passwordMatches = false;
        }

        if (!usernameMatches || !passwordMatches) {
            return error(HttpStatus.UNAUTHORIZED, "Incorrect username or password.");
        }

        HttpSession oldSession = request.getSession(false);
        if (oldSession != null) oldSession.invalidate();

        HttpSession newSession = request.getSession(true);
        newSession.setAttribute("admin", true);
        newSession.setAttribute("csrfToken", newToken());
        loginWindows.remove(ip);

        return ResponseEntity.ok(Map.of("message", "Admin login successful!"));
    }

    @GetMapping("/api/admin/session")
    public Map<String, Boolean> adminSession(HttpServletRequest request) {
        return Map.of("authenticated", isAdmin(request));
    }

    @PostMapping("/api/admin/logout")
    public ResponseEntity<?> logout(HttpServletRequest request) {
        if (!validCsrf(request)) {
            return error(HttpStatus.FORBIDDEN, "Invalid CSRF token.");
        }
        HttpSession session = request.getSession(false);
        if (session != null) session.invalidate();
        return ResponseEntity.ok(Map.of("message", "Logged out successfully."));
    }

    @GetMapping("/")
    public ResponseEntity<Resource> homePage() {
        return htmlFile("index.html");
    }

    @GetMapping("/admin.html")
    public ResponseEntity<?> adminPage(HttpServletRequest request) {
        if (!isAdmin(request)) {
            return ResponseEntity.status(HttpStatus.FOUND)
                .header(HttpHeaders.LOCATION, "/login.html").build();
        }
        return htmlFile("admin.html");
    }

    private ResponseEntity<Resource> htmlFile(String filename) {
        Path file = Path.of(frontendDirectory).toAbsolutePath().normalize().resolve(filename);
        Resource resource = new FileSystemResource(file);
        if (!resource.exists()) return ResponseEntity.notFound().build();
        return ResponseEntity.ok().contentType(MediaType.TEXT_HTML).body(resource);
    }

    @PostMapping("/api/bookings")
    public ResponseEntity<?> createBooking(@RequestBody(required = false) BookingRequest booking) {
        if (booking == null
            || booking.customer_name() == null
            || booking.phone() == null
            || booking.destination() == null
            || booking.pickup_location() == null
            || booking.travel_date() == null) {
            return error(HttpStatus.BAD_REQUEST, "Please provide valid booking information.");
        }

        String name = booking.customer_name().trim();
        String phone = booking.phone().trim();
        String destination = booking.destination().trim();
        String pickup = booking.pickup_location().trim();
        String date = booking.travel_date().trim();

        boolean validDate;
        try {
            validDate = LocalDate.parse(date).toString().equals(date);
        } catch (DateTimeParseException ex) {
            validDate = false;
        }

        Integer days = booking.duration_days();
        Double amount = booking.total_amount();

        if (name.length() < 2 || name.length() > 100
            || !phone.matches("^\\+?[0-9\\s-]{7,20}$")
            || destination.length() < 2 || destination.length() > 100
            || pickup.length() < 2 || pickup.length() > 100
            || !validDate
            || days == null || days < 1 || days > 365
            || amount == null || !Double.isFinite(amount) || amount < 0 || amount > 100000000) {
            return error(HttpStatus.BAD_REQUEST, "Please provide valid booking information.");
        }

        Long id = jdbc.execute((ConnectionCallback<Long>) connection -> {
            try (PreparedStatement statement = connection.prepareStatement("""
                INSERT INTO bookings (
                    customer_name, phone, destination, pickup_location,
                    travel_date, duration_days, total_amount
                ) VALUES (?, ?, ?, ?, ?, ?, ?)
                """)) {
                statement.setString(1, name);
                statement.setString(2, phone);
                statement.setString(3, destination);
                statement.setString(4, pickup);
                statement.setString(5, date);
                statement.setInt(6, days);
                statement.setDouble(7, amount);
                statement.executeUpdate();

                try (Statement idStatement = connection.createStatement();
                     ResultSet result = idStatement.executeQuery("SELECT last_insert_rowid()")) {
                    return result.next() ? result.getLong(1) : null;
                }
            }
        });

        return ResponseEntity.status(HttpStatus.CREATED)
            .body(Map.of("message", "Booking saved successfully!", "bookingId", id));
    }

    @GetMapping("/api/bookings")
    public ResponseEntity<?> getBookings(HttpServletRequest request) {
        if (!isAdmin(request)) return error(HttpStatus.UNAUTHORIZED, "Please log in as administrator.");
        return ResponseEntity.ok(jdbc.queryForList(
            "SELECT * FROM bookings ORDER BY created_at DESC"
        ));
    }

    @PutMapping("/api/bookings/{id}/status")
    public ResponseEntity<?> updateBookingStatus(
        @PathVariable long id,
        @RequestBody Map<String, Object> body,
        HttpServletRequest request
    ) {
        if (!isAdmin(request)) return error(HttpStatus.UNAUTHORIZED, "Please log in as administrator.");
        if (!validCsrf(request)) return error(HttpStatus.FORBIDDEN, "Invalid CSRF token.");

        Object statusValue = body.get("booking_status");
        if (id < 1 || !(statusValue instanceof String status)
            || !Set.of("Pending", "Confirmed", "Cancelled").contains(status)) {
            return error(HttpStatus.BAD_REQUEST, "Invalid booking ID or booking status.");
        }

        int changed = jdbc.update(
            "UPDATE bookings SET booking_status = ? WHERE id = ?", status, id
        );
        if (changed == 0) return error(HttpStatus.NOT_FOUND, "Booking not found.");
        return ResponseEntity.ok(Map.of("message", "Booking status updated successfully!"));
    }

    @DeleteMapping("/api/bookings/{id}")
    public ResponseEntity<?> deleteBooking(@PathVariable long id, HttpServletRequest request) {
        if (!isAdmin(request)) return error(HttpStatus.UNAUTHORIZED, "Please log in as administrator.");
        if (!validCsrf(request)) return error(HttpStatus.FORBIDDEN, "Invalid CSRF token.");
        if (id < 1) return error(HttpStatus.BAD_REQUEST, "Invalid booking ID.");

        int changed = jdbc.update("DELETE FROM bookings WHERE id = ?", id);
        if (changed == 0) return error(HttpStatus.NOT_FOUND, "Booking not found.");
        return ResponseEntity.ok(Map.of("message", "Booking deleted successfully!"));
    }

    @GetMapping("/api/bookings/search")
    public ResponseEntity<?> searchBookings(
        @RequestParam(name = "q", required = false) String query,
        HttpServletRequest request
    ) {
        if (!isAdmin(request)) return error(HttpStatus.UNAUTHORIZED, "Please log in as administrator.");
        if (query == null || query.isBlank()) {
            return error(HttpStatus.BAD_REQUEST, "Please enter a search term.");
        }

        String keyword = "%" + query.trim() + "%";
        return ResponseEntity.ok(jdbc.queryForList("""
            SELECT * FROM bookings
            WHERE customer_name LIKE ? OR phone LIKE ? OR destination LIKE ?
            ORDER BY created_at DESC
            """, keyword, keyword, keyword));
    }

    @GetMapping("/api/test")
    public Map<String, String> test() {
        return Map.of("message", "YatraRide Nepal Backend is connected!");
    }
}
