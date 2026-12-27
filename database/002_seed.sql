-- Password hash untuk "password123" (akan diganti dari script seed/bcrypt)
INSERT INTO users (name, email, password, phone, role) VALUES
('Pemilik Kos', 'admin@kostku.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '081234567890', 'admin'),
('Budi Santoso', 'budi@kostku.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '081298765432', 'tenant')
ON CONFLICT (email) DO NOTHING;

INSERT INTO rooms (room_number, floor, monthly_price, facilities, status) VALUES
('A101', 1, 850000, 'Kasur, Lemari, Meja, WiFi', 'available'),
('A102', 1, 1200000, 'AC, Kamar Mandi Dalam, Kasur, WiFi', 'available')
ON CONFLICT (room_number) DO NOTHING;