import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class TestBcrypt {
    public static void main(String[] args) {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder(12);
        System.out.println("Matches Admin@123: " + encoder.matches("Admin@123", "$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LeuEkxMV9fJKPsNv6"));
        System.out.println("Matches admin: " + encoder.matches("admin", "$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LeuEkxMV9fJKPsNv6"));
        System.out.println("New Hash for Admin@123: " + encoder.encode("Admin@123"));
    }
}
