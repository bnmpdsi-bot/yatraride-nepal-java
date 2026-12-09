package np.yatraride;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.nio.file.Files;
import java.nio.file.Path;
import java.sql.ResultSet;
import java.util.HashSet;
import java.util.Set;

@SpringBootApplication
public class YatraRideApplication {

    public static void main(String[] args) throws Exception {
        Files.createDirectories(Path.of("data"));
        SpringApplication.run(YatraRideApplication.class, args);
    }

    @Bean
    PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    ApplicationRunner initializeDatabase(JdbcTemplate jdbc) {
        return args -> {
            Integer count = jdbc.queryForObject(
                "SELECT COUNT(*) FROM sqlite_master WHERE type='table' AND name='bookings'",
                Integer.class
            );

            if (count == null || count == 0) {
                createBookingsTable(jdbc);
                System.out.println("Created SQLite bookings table.");
                return;
            }

            Set<String> columns = new HashSet<>();
            jdbc.query("PRAGMA table_info(bookings)", (org.springframework.jdbc.core.RowCallbackHandler) rs -> { columns.add(rs.getString("name")); });

            // Preserve the migration behavior from the previous Node.js backend.
            if (columns.contains("email") || columns.contains("travelers")) {
                jdbc.execute("ALTER TABLE bookings RENAME TO bookings_old");
                createBookingsTable(jdbc);
                jdbc.execute("""
                    INSERT INTO bookings (
                        id, customer_name, phone, destination, pickup_location,
                        travel_date, duration_days, total_amount, booking_status, created_at
                    )
                    SELECT
                        id, customer_name, COALESCE(phone, ''), destination,
                        'Not specified', travel_date, 1, 0, booking_status, created_at
                    FROM bookings_old
                    """);
                jdbc.execute("DROP TABLE bookings_old");
                System.out.println("Migrated the older bookings table.");
            } else {
                if (!columns.contains("pickup_location")) {
                    jdbc.execute("ALTER TABLE bookings ADD COLUMN pickup_location TEXT NOT NULL DEFAULT 'Not specified'");
                }
                if (!columns.contains("duration_days")) {
                    jdbc.execute("ALTER TABLE bookings ADD COLUMN duration_days INTEGER NOT NULL DEFAULT 1");
                }
                if (!columns.contains("total_amount")) {
                    jdbc.execute("ALTER TABLE bookings ADD COLUMN total_amount REAL NOT NULL DEFAULT 0");
                }
                if (!columns.contains("booking_status")) {
                    jdbc.execute("ALTER TABLE bookings ADD COLUMN booking_status TEXT DEFAULT 'Pending'");
                }
                if (!columns.contains("created_at")) {
                    jdbc.execute("ALTER TABLE bookings ADD COLUMN created_at DATETIME DEFAULT CURRENT_TIMESTAMP");
                }
            }
            System.out.println("YatraRide SQLite database is ready.");
        };
    }

    private static void createBookingsTable(JdbcTemplate jdbc) {
        jdbc.execute("""
            CREATE TABLE bookings (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                customer_name TEXT NOT NULL,
                phone TEXT NOT NULL,
                destination TEXT NOT NULL,
                pickup_location TEXT NOT NULL,
                travel_date TEXT NOT NULL,
                duration_days INTEGER NOT NULL,
                total_amount REAL NOT NULL,
                booking_status TEXT DEFAULT 'Pending',
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
            """);
    }
}
