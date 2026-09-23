SET NAMES utf8mb4;
SET time_zone = '+00:00';

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS `orders`;
DROP TABLE IF EXISTS `items`;
DROP TABLE IF EXISTS `vendors`;
DROP TABLE IF EXISTS `users`;
SET FOREIGN_KEY_CHECKS = 1;

-- ---------------------------------------------------------------------
--  vendors
-- ---------------------------------------------------------------------
CREATE TABLE `vendors` (
  `id`          CHAR(24)     NOT NULL,
  `name`        VARCHAR(255) NOT NULL,
  `description` TEXT         NULL,
  `contact`     VARCHAR(255) NOT NULL,
  `unique_id`   VARCHAR(255) NOT NULL,
  `password`    VARCHAR(255) NOT NULL,
  `created_at`  DATETIME(3)  NOT NULL,
  `updated_at`  DATETIME(3)  NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `vendors_unique_id_unique` (`unique_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `vendors`
  (`id`, `name`, `description`, `contact`, `unique_id`, `password`, `created_at`, `updated_at`)
VALUES
  ('6a788e2603e5131f3f444be2','XI-RPL','Kantin ini dikelola oleh kelas XI-RPL sebagai praktik mata pelajaran PKK/KIK','+6281211005944','vd-0001','admin123','2026-08-09 14:26:46.668','2026-08-09 14:26:46.668'),
  ('6a788e2603e5131f3f444be3','XI-SIJA','Kantin ini dikelola oleh kelas XI-SIJA sebagai praktik mata pelajaran PKK/KIK','+6281211005944','vd-0002','admin123','2026-08-09 14:26:46.672','2026-08-09 14:26:46.672'),
  ('6a788e2603e5131f3f444be4','XI-TKJ','Kantin ini dikelola oleh kelas XI-TKJ sebagai praktik mata pelajaran PKK/KIK','+6281211005944','vd-0003','admin123','2026-08-09 14:26:46.672','2026-08-09 14:26:46.672'),
  ('6a788e2603e5131f3f444be5','XI-DPIB','Kantin ini dikelola oleh kelas XI-DPIB sebagai praktik mata pelajaran PKK/KIK','+6281211005944','vd-0004','admin123','2026-08-09 14:26:46.672','2026-08-09 14:26:46.672'),
  ('6a788e2603e5131f3f444be6','XI-TKP','Kantin ini dikelola oleh kelas XI-TKP sebagai praktik mata pelajaran PKK/KIK','+6281211005944','vd-0005','admin123','2026-08-09 14:26:46.672','2026-08-09 14:26:46.672'),
  ('6a788e2603e5131f3f444be7','XI-TKR','Kantin ini dikelola oleh kelas XI-TKR sebagai praktik mata pelajaran PKK/KIK','+6281211005944','vd-0006','admin123','2026-08-09 14:26:46.672','2026-08-09 14:26:46.672'),
  ('6a788e2603e5131f3f444be8','XI-TP','Kantin ini dikelola oleh kelas XI-TP sebagai praktik mata pelajaran PKK/KIK','+6281211005944','vd-0007','admin123','2026-08-09 14:26:46.672','2026-08-09 14:26:46.672'),
  ('6a788e2603e5131f3f444be9','XI-DGM','Kantin ini dikelola oleh kelas XI-DGM sebagai praktik mata pelajaran PKK/KIK','+6281211005944','vd-0008','admin123','2026-08-09 14:26:46.672','2026-08-09 14:26:46.672'),
  ('6a788e2603e5131f3f444bea','XI-TITL','Kantin ini dikelola oleh kelas XI-TITL sebagai praktik mata pelajaran PKK/KIK','+6281211005944','vd-0009','admin123','2026-08-09 14:26:46.672','2026-08-09 14:26:46.672');

-- ---------------------------------------------------------------------
--  items
-- ---------------------------------------------------------------------
CREATE TABLE `items` (
  `id`          CHAR(24)     NOT NULL,
  `vendor_id`   CHAR(24)     NOT NULL,
  `name`        VARCHAR(255) NOT NULL,
  `photo`       VARCHAR(500) NOT NULL DEFAULT '',
  `price`       INT UNSIGNED NOT NULL,
  `description` TEXT         NULL,
  `type`        VARCHAR(100) NOT NULL DEFAULT '',
  `created_at`  DATETIME(3)  NOT NULL,
  `updated_at`  DATETIME(3)  NOT NULL,
  PRIMARY KEY (`id`),
  KEY `items_vendor_id_index` (`vendor_id`),
  CONSTRAINT `items_vendor_id_foreign`
    FOREIGN KEY (`vendor_id`) REFERENCES `vendors`(`id`)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `items`
  (`id`, `vendor_id`, `name`, `photo`, `price`, `description`, `type`, `created_at`, `updated_at`)
VALUES
  -- XI-RPL (be2)
  ('6a9a9e0d98edf4fb47cec69a','6a788e2603e5131f3f444be2','Nasi Goreng Sosis','https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&auto=format&fit=crop&q=60',12000,'Nasi goreng dengan potongan sosis, telur, dan kerupuk.','Makanan','2026-09-04 10:31:41.580','2026-09-04 10:31:41.580'),
  ('6a9a9e0d98edf4fb47cec69b','6a788e2603e5131f3f444be2','Mie Goreng Instan','https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&auto=format&fit=crop&q=60',7000,'Mie instan goreng dengan telur dan sayuran.','Makanan','2026-09-04 10:31:41.584','2026-09-04 10:31:41.584'),
  ('6a9a9e0d98edf4fb47cec69c','6a788e2603e5131f3f444be2','Pisang Goreng','https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop&q=60',3000,'Pisang goreng crispy dengan taburan gula halus.','Snack','2026-09-04 10:31:41.584','2026-09-04 10:31:41.584'),
  ('6a9a9e0d98edf4fb47cec69d','6a788e2603e5131f3f444be2','Tahu Isi','https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop&q=60',3000,'Tahu goreng berisi sayuran dan bihun.','Snack','2026-09-04 10:31:41.584','2026-09-04 10:31:41.584'),
  ('6a9a9e0d98edf4fb47cec69e','6a788e2603e5131f3f444be2','Kopi Susu','https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=60',7000,'Kopi hitam dengan susu kental manis.','Minuman','2026-09-04 10:31:41.584','2026-09-04 10:31:41.584'),
  ('6a9a9e0d98edf4fb47cec69f','6a788e2603e5131f3f444be2','Jus Jeruk','https://images.unsplash.com/photo-1613478223719-2ab802602423?w=600&auto=format&fit=crop&q=60',5000,'Jus jeruk segar perasan asli tanpa pengawet.','Minuman','2026-09-04 10:31:41.584','2026-09-04 10:31:41.584'),
  ('6a9a9e0d98edf4fb47cec6a0','6a788e2603e5131f3f444be2','Cilok','https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&auto=format&fit=crop&q=60',5000,'Aci bulat kenyal dengan bumbu kacang pedas.','Snack','2026-09-04 10:31:41.584','2026-09-04 10:31:41.584'),
  ('6a9a9e0d98edf4fb47cec6a1','6a788e2603e5131f3f444be2','Roti Bakar Keju','https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&auto=format&fit=crop&q=60',8000,'Roti tawar panggang dengan keju dan mentega.','Snack','2026-09-04 10:31:41.584','2026-09-04 10:31:41.584'),
  ('6a9a9e0d98edf4fb47cec6a2','6a788e2603e5131f3f444be2','Es Teh Susu','https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&auto=format&fit=crop&q=60',5000,'Teh manis dengan susu dan es batu.','Minuman','2026-09-04 10:31:41.585','2026-09-04 10:31:41.585'),
  ('6a9a9e0d98edf4fb47cec6a3','6a788e2603e5131f3f444be2','Kentang Spiral','https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&auto=format&fit=crop&q=60',7000,'Kentang goreng spiral dengan bumbu tabur.','Snack','2026-09-04 10:31:41.585','2026-09-04 10:31:41.585'),

  -- XI-SIJA (be3)
  ('6a9a9e0d98edf4fb47cec6a4','6a788e2603e5131f3f444be3','Mie Ayam Pangsit','https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&auto=format&fit=crop&q=60',12000,'Mie ayam dengan pangsit goreng dan kuah kaldu.','Makanan','2026-09-04 10:31:41.585','2026-09-04 10:31:41.585'),
  ('6a9a9e0d98edf4fb47cec6a5','6a788e2603e5131f3f444be3','Nasi Uduk Komplit','https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?w=600&auto=format&fit=crop&q=60',10000,'Nasi uduk dengan bihun, kentang balado, dan kerupuk.','Makanan','2026-09-04 10:31:41.585','2026-09-04 10:31:41.585'),
  ('6a9a9e0d98edf4fb47cec6a6','6a788e2603e5131f3f444be3','Kue Cubit','https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=600&auto=format&fit=crop&q=60',3000,'Kue cubit lembut dengan topping meses dan keju.','Snack','2026-09-04 10:31:41.585','2026-09-04 10:31:41.585'),
  ('6a9a9e0d98edf4fb47cec6a7','6a788e2603e5131f3f444be3','Jasuke','https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&auto=format&fit=crop&q=60',6000,'Jagung manis dengan susu dan keju parut.','Snack','2026-09-04 10:31:41.585','2026-09-04 10:31:41.585'),
  ('6a9a9e0d98edf4fb47cec6a8','6a788e2603e5131f3f444be3','Es Campur','https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&auto=format&fit=crop&q=60',8000,'Es campur dengan buah, cincau, dan sirup.','Minuman','2026-09-04 10:31:41.585','2026-09-04 10:31:41.585'),
  ('6a9a9e0d98edf4fb47cec6a9','6a788e2603e5131f3f444be3','Susu Cokelat','https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600&auto=format&fit=crop&q=60',6000,'Susu cokelat dingin dalam kemasan botol.','Minuman','2026-09-04 10:31:41.585','2026-09-04 10:31:41.585'),
  ('6a9a9e0d98edf4fb47cec6aa','6a788e2603e5131f3f444be3','Lumpia Sayur','https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=600&auto=format&fit=crop&q=60',4000,'Lumpia goreng isi sayuran dan bihun.','Snack','2026-09-04 10:31:41.585','2026-09-04 10:31:41.585'),
  ('6a9a9e0d98edf4fb47cec6ab','6a788e2603e5131f3f444be3','Donat Coklat','https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&auto=format&fit=crop&q=60',4000,'Donat empuk dengan topping coklat leleh.','Snack','2026-09-04 10:31:41.585','2026-09-04 10:31:41.585'),
  ('6a9a9e0d98edf4fb47cec6ac','6a788e2603e5131f3f444be3','Teh Botol','https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&auto=format&fit=crop&q=60',4000,'Teh botol siap minum dingin.','Minuman','2026-09-04 10:31:41.585','2026-09-04 10:31:41.585'),
  ('6a9a9e0d98edf4fb47cec6ad','6a788e2603e5131f3f444be3','Makaroni Pedas','https://images.unsplash.com/photo-1621996346565-e3d5d6281298?w=600&auto=format&fit=crop&q=60',5000,'Makaroni goreng dengan bumbu pedas.','Snack','2026-09-04 10:31:41.585','2026-09-04 10:31:41.585'),

  -- XI-TKJ (be4)
  ('6a9a9e0d98edf4fb47cec6ae','6a788e2603e5131f3f444be4','Bakso Tusuk','https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&auto=format&fit=crop&q=60',5000,'Bakso sapi tusuk dengan saus sambal.','Snack','2026-09-04 10:31:41.585','2026-09-04 10:31:41.585'),
  ('6a9a9e0d98edf4fb47cec6af','6a788e2603e5131f3f444be4','Nasi Kuning','https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?w=600&auto=format&fit=crop&q=60',10000,'Nasi kuning dengan telur, tempe, dan kerupuk.','Makanan','2026-09-04 10:31:41.585','2026-09-04 10:31:41.585'),
  ('6a9a9e0d98edf4fb47cec6b0','6a788e2603e5131f3f444be4','Mie Kuah','https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&auto=format&fit=crop&q=60',7000,'Mie instan kuah dengan telur dan sayuran.','Makanan','2026-09-04 10:31:41.585','2026-09-04 10:31:41.585'),
  ('6a9a9e0d98edf4fb47cec6b1','6a788e2603e5131f3f444be4','Keripik Talas','https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=600&auto=format&fit=crop&q=60',4000,'Keripik talas renyah dengan rasa gurih.','Snack','2026-09-04 10:31:41.585','2026-09-04 10:31:41.585'),
  ('6a9a9e0d98edf4fb47cec6b2','6a788e2603e5131f3f444be4','Es Mambo','https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&auto=format&fit=crop&q=60',2000,'Es mambo rasa buah segar.','Minuman','2026-09-04 10:31:41.585','2026-09-04 10:31:41.585'),
  ('6a9a9e0d98edf4fb47cec6b3','6a788e2603e5131f3f444be4','Jus Alpukat','https://images.unsplash.com/photo-1613478223719-2ab802602423?w=600&auto=format&fit=crop&q=60',7000,'Jus alpukat dengan susu kental manis.','Minuman','2026-09-04 10:31:41.585','2026-09-04 10:31:41.585'),
  ('6a9a9e0d98edf4fb47cec6b4','6a788e2603e5131f3f444be4','Tempura Sosis','https://images.unsplash.com/photo-1562967914-608f82629710?w=600&auto=format&fit=crop&q=60',6000,'Sosis tempura goreng dengan saus sambal.','Snack','2026-09-04 10:31:41.585','2026-09-04 10:31:41.585'),
  ('6a9a9e0d98edf4fb47cec6b5','6a788e2603e5131f3f444be4','Pisang Coklat','https://images.unsplash.com/photo-1603532648955-03931025ed75?w=600&auto=format&fit=crop&q=60',5000,'Pisang goreng dengan coklat lumer.','Snack','2026-09-04 10:31:41.585','2026-09-04 10:31:41.585'),
  ('6a9a9e0d98edf4fb47cec6b6','6a788e2603e5131f3f444be4','Air Mineral','https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600&auto=format&fit=crop&q=60',3000,'Air mineral dingin kemasan botol.','Minuman','2026-09-04 10:31:41.585','2026-09-04 10:31:41.585'),
  ('6a9a9e0d98edf4fb47cec6b7','6a788e2603e5131f3f444be4','Onde-Onde','https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&auto=format&fit=crop&q=60',3000,'Onde-onde kenyal dengan isi kacang hijau.','Snack','2026-09-04 10:31:41.585','2026-09-04 10:31:41.585'),
  ('6a9a9e0d98edf4fb47cec6f4','6a788e2603e5131f3f444be4','Nasi Liwet','https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&auto=format&fit=crop&q=60',10000,'Nasi liwet dengan ayam suwir dan sambal.','Makanan','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587'),
  ('6a9a9e0d98edf4fb47cec6f5','6a788e2603e5131f3f444be4','Mie Ayam Bakso','https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&auto=format&fit=crop&q=60',12000,'Mie ayam dengan bakso dan kuah kaldu.','Makanan','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587'),
  ('6a9a9e0d98edf4fb47cec6f6','6a788e2603e5131f3f444be4','Kue Bogis','https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=600&auto=format&fit=crop&q=60',3000,'Kue bogis lembut dengan topping keju.','Snack','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587'),
  ('6a9a9e0d98edf4fb47cec6f7','6a788e2603e5131f3f444be4','Keripik Kentang','https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=600&auto=format&fit=crop&q=60',4000,'Keripik kentang renyah dengan rasa asin.','Snack','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587'),
  ('6a9a9e0d98edf4fb47cec6f8','6a788e2603e5131f3f444be4','Es Sirup','https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&auto=format&fit=crop&q=60',3000,'Es sirup segar dengan berbagai pilihan rasa.','Minuman','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587'),
  ('6a9a9e0d98edf4fb47cec6f9','6a788e2603e5131f3f444be4','Jus Sayur','https://images.unsplash.com/photo-1613478223719-2ab802602423?w=600&auto=format&fit=crop&q=60',6000,'Jus sayur segar untuk kesehatan.','Minuman','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587'),
  ('6a9a9e0d98edf4fb47cec6fa','6a788e2603e5131f3f444be4','Pisang Keju','https://images.unsplash.com/photo-1603532648955-03931025ed75?w=600&auto=format&fit=crop&q=60',5000,'Pisang goreng dengan keju dan coklat.','Snack','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587'),
  ('6a9a9e0d98edf4fb47cec6fb','6a788e2603e5131f3f444be4','Kue Semprong','https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&auto=format&fit=crop&q=60',2000,'Kue semprong renyah dengan gula.','Snack','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587'),
  ('6a9a9e0d98edf4fb47cec6fc','6a788e2603e5131f3f444be4','Cincau','https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&auto=format&fit=crop&q=60',4000,'Minuman cincau segar dengan sirup.','Minuman','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587'),
  ('6a9a9e0d98edf4fb47cec6fd','6a788e2603e5131f3f444be4','Spring Roll','https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=600&auto=format&fit=crop&q=60',5000,'Spring roll goreng isi sayuran.','Snack','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587'),

  -- XI-DPIB (be5)
  ('6a9a9e0d98edf4fb47cec6b8','6a788e2603e5131f3f444be5','Nasi Ayam Geprek','https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&auto=format&fit=crop&q=60',13000,'Nasi dengan ayam geprek pedas dan sambal bawang.','Makanan','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),
  ('6a9a9e0d98edf4fb47cec6b9','6a788e2603e5131f3f444be5','Bakso Mie','https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&auto=format&fit=crop&q=60',12000,'Bakso dengan mie dan kuah kaldu sapi.','Makanan','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),
  ('6a9a9e0d98edf4fb47cec6ba','6a788e2603e5131f3f444be5','Leker','https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=600&auto=format&fit=crop&q=60',5000,'Leker manis dengan isian coklat dan kacang.','Snack','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),
  ('6a9a9e0d98edf4fb47cec6bb','6a788e2603e5131f3f444be5','Bakwan Jagung','https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop&q=60',3000,'Bakwan jagung renyah dengan cabai rawit.','Snack','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),
  ('6a9a9e0d98edf4fb47cec6bc','6a788e2603e5131f3f444be5','Es Selasih','https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&auto=format&fit=crop&q=60',5000,'Es sirup dengan biji selasih dan cincau.','Minuman','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),
  ('6a9a9e0d98edf4fb47cec6bd','6a788e2603e5131f3f444be5','Jus Mangga','https://images.unsplash.com/photo-1613478223719-2ab802602423?w=600&auto=format&fit=crop&q=60',7000,'Jus mangga segar dengan susu kental manis.','Minuman','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),
  ('6a9a9e0d98edf4fb47cec6be','6a788e2603e5131f3f444be5','Crispy Chicken','https://images.unsplash.com/photo-1562967914-608f82629710?w=600&auto=format&fit=crop&q=60',8000,'Ayam crispy dengan saus sambal.','Snack','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),
  ('6a9a9e0d98edf4fb47cec6bf','6a788e2603e5131f3f444be5','Klepon','https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&auto=format&fit=crop&q=60',3000,'Klepon kenyal dengan isian gula merah.','Snack','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),
  ('6a9a9e0d98edf4fb47cec6c0','6a788e2603e5131f3f444be5','Minuman Yogurt','https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&auto=format&fit=crop&q=60',8000,'Yogurt drink segar rasa stroberi.','Minuman','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),
  ('6a9a9e0d98edf4fb47cec6c1','6a788e2603e5131f3f444be5','Pangsit Goreng','https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&auto=format&fit=crop&q=60',4000,'Pangsit goreng renyah dengan saus asam manis.','Snack','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),

  -- XI-TKP (be6)
  ('6a9a9e0d98edf4fb47cec6c2','6a788e2603e5131f3f444be6','Nasi Soto','https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&auto=format&fit=crop&q=60',12000,'Nasi dengan soto ayam dan kuah hangat.','Makanan','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),
  ('6a9a9e0d98edf4fb47cec6c3','6a788e2603e5131f3f444be6','Mie Rebus','https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&auto=format&fit=crop&q=60',7000,'Mie rebus dengan telur dan sayuran.','Makanan','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),
  ('6a9a9e0d98edf4fb47cec6c4','6a788e2603e5131f3f444be6','Roti Tawar Panggang','https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&auto=format&fit=crop&q=60',6000,'Roti tawar panggang dengan selai coklat.','Snack','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),
  ('6a9a9e0d98edf4fb47cec6c5','6a788e2603e5131f3f444be6','Tempe Mendoan','https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop&q=60',2000,'Tempe mendoan goreng dengan cabai rawit.','Snack','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),
  ('6a9a9e0d98edf4fb47cec6c6','6a788e2603e5131f3f444be6','Es Kelapa Muda','https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&auto=format&fit=crop&q=60',6000,'Es kelapa muda segar dengan daging kelapa.','Minuman','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),
  ('6a9a9e0d98edf4fb47cec6c7','6a788e2603e5131f3f444be6','Jus Tomat','https://images.unsplash.com/photo-1613478223719-2ab802602423?w=600&auto=format&fit=crop&q=60',5000,'Jus tomat segar dengan sedikit garam.','Minuman','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),
  ('6a9a9e0d98edf4fb47cec6c8','6a788e2603e5131f3f444be6','Dimsum Ayam','https://images.unsplash.com/photo-1562967914-608f82629710?w=600&auto=format&fit=crop&q=60',7000,'Dimsum ayam dengan saus sambal.','Snack','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),
  ('6a9a9e0d98edf4fb47cec6c9','6a788e2603e5131f3f444be6','Kue Lapis','https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&auto=format&fit=crop&q=60',2000,'Kue lapis legit berwarna-warni.','Snack','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),
  ('6a9a9e0d98edf4fb47cec6ca','6a788e2603e5131f3f444be6','Sari Kacang Hijau','https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&auto=format&fit=crop&q=60',5000,'Minuman sari kacang hijau dengan susu.','Minuman','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),
  ('6a9a9e0d98edf4fb47cec6cb','6a788e2603e5131f3f444be6','Risoles','https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=600&auto=format&fit=crop&q=60',4000,'Risoles isi ragout sayur dan ayam.','Snack','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),

  -- XI-TKR (be7)
  ('6a9a9e0d98edf4fb47cec6cc','6a788e2603e5131f3f444be7','Nasi Pecel','https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&auto=format&fit=crop&q=60',10000,'Nasi dengan pecel sayur dan sambal kacang.','Makanan','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),
  ('6a9a9e0d98edf4fb47cec6cd','6a788e2603e5131f3f444be7','Mie Aceh','https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&auto=format&fit=crop&q=60',12000,'Mie Aceh dengan potongan daging dan kuah kari.','Makanan','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),
  ('6a9a9e0d98edf4fb47cec6ce','6a788e2603e5131f3f444be7','Kue Lumpur','https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=600&auto=format&fit=crop&q=60',3000,'Kue lumpur lembut dengan topping kismis.','Snack','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),
  ('6a9a9e0d98edf4fb47cec6cf','6a788e2603e5131f3f444be7','Gethuk','https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&auto=format&fit=crop&q=60',2000,'Gethuk singkong manis dengan parutan kelapa.','Snack','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),
  ('6a9a9e0d98edf4fb47cec6d0','6a788e2603e5131f3f444be7','Es Dawet','https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&auto=format&fit=crop&q=60',6000,'Es dawet dengan cendol dan sirup gula merah.','Minuman','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),
  ('6a9a9e0d98edf4fb47cec6d1','6a788e2603e5131f3f444be7','Jus Nanas','https://images.unsplash.com/photo-1613478223719-2ab802602423?w=600&auto=format&fit=crop&q=60',5000,'Jus nanas segar tanpa pengawet.','Minuman','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),
  ('6a9a9e0d98edf4fb47cec6d2','6a788e2603e5131f3f444be7','Sosis Solo','https://images.unsplash.com/photo-1603532648955-03931025ed75?w=600&auto=format&fit=crop&q=60',4000,'Dadar gulung isi ayam gurih.','Snack','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),
  ('6a9a9e0d98edf4fb47cec6d3','6a788e2603e5131f3f444be7','Bolu Kukus','https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&auto=format&fit=crop&q=60',3000,'Bolu kukus lembut dengan warna-warni.','Snack','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),
  ('6a9a9e0d98edf4fb47cec6d4','6a788e2603e5131f3f444be7','Teh Tarik','https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&auto=format&fit=crop&q=60',6000,'Teh tarik dengan susu kental manis.','Minuman','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),
  ('6a9a9e0d98edf4fb47cec6d5','6a788e2603e5131f3f444be7','Pastel','https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=600&auto=format&fit=crop&q=60',3000,'Pastel goreng isi sayuran dan bihun.','Snack','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),

  -- XI-TP (be8)
  ('6a9a9e0d98edf4fb47cec6d6','6a788e2603e5131f3f444be8','Nasi Campur','https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&auto=format&fit=crop&q=60',12000,'Nasi campur dengan lauk pauk lengkap.','Makanan','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),
  ('6a9a9e0d98edf4fb47cec6d7','6a788e2603e5131f3f444be8','Mie Goreng Spesial','https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&auto=format&fit=crop&q=60',10000,'Mie goreng dengan telur, sosis, dan sayuran.','Makanan','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),
  ('6a9a9e0d98edf4fb47cec6d8','6a788e2603e5131f3f444be8','Kue Pukis','https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=600&auto=format&fit=crop&q=60',3000,'Kue pukis empuk dengan topping meses.','Snack','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),
  ('6a9a9e0d98edf4fb47cec6d9','6a788e2603e5131f3f444be8','Singkong Keju','https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop&q=60',4000,'Singkong goreng dengan taburan keju.','Snack','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),
  ('6a9a9e0d98edf4fb47cec6da','6a788e2603e5131f3f444be8','Es Buah','https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&auto=format&fit=crop&q=60',7000,'Es buah segar dengan aneka potongan buah.','Minuman','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),
  ('6a9a9e0d98edf4fb47cec6db','6a788e2603e5131f3f444be8','Jus Pepaya','https://images.unsplash.com/photo-1613478223719-2ab802602423?w=600&auto=format&fit=crop&q=60',5000,'Jus pepaya segar kaya vitamin.','Minuman','2026-09-04 10:31:41.586','2026-09-04 10:31:41.586'),
  ('6a9a9e0d98edf4fb47cec6dc','6a788e2603e5131f3f444be8','Cakwe','https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&auto=format&fit=crop&q=60',3000,'Cakwe goreng renyah dengan saus sambal.','Snack','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587'),
  ('6a9a9e0d98edf4fb47cec6dd','6a788e2603e5131f3f444be8','Brownies','https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&auto=format&fit=crop&q=60',5000,'Brownies coklat lembut dengan kacang.','Snack','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587'),
  ('6a9a9e0d98edf4fb47cec6de','6a788e2603e5131f3f444be8','Minuman Bersoda','https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600&auto=format&fit=crop&q=60',5000,'Minuman bersoda dingin kemasan kaleng.','Minuman','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587'),
  ('6a9a9e0d98edf4fb47cec6df','6a788e2603e5131f3f444be8','Lemper','https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=600&auto=format&fit=crop&q=60',3000,'Lemper ketan isi ayam gurih.','Snack','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587'),

  -- XI-DGM (be9)
  ('6a9a9e0d98edf4fb47cec6e0','6a788e2603e5131f3f444be9','Nasi Bebek','https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&auto=format&fit=crop&q=60',15000,'Nasi dengan bebek goreng dan sambal.','Makanan','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587'),
  ('6a9a9e0d98edf4fb47cec6e1','6a788e2603e5131f3f444be9','Mie Instan Keju','https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&auto=format&fit=crop&q=60',8000,'Mie instan dengan keju dan sosis.','Makanan','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587'),
  ('6a9a9e0d98edf4fb47cec6e2','6a788e2603e5131f3f444be9','Kue Ape','https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=600&auto=format&fit=crop&q=60',2000,'Kue ape tipis dengan gula merah.','Snack','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587'),
  ('6a9a9e0d98edf4fb47cec6e3','6a788e2603e5131f3f444be9','Tahu Bacem','https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop&q=60',3000,'Tahu bacem manis gurih khas Jawa.','Snack','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587'),
  ('6a9a9e0d98edf4fb47cec6e4','6a788e2603e5131f3f444be9','Es Krim','https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&auto=format&fit=crop&q=60',5000,'Es krim vanila dengan cone.','Minuman','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587'),
  ('6a9a9e0d98edf4fb47cec6e5','6a788e2603e5131f3f444be9','Jus Belimbing','https://images.unsplash.com/photo-1613478223719-2ab802602423?w=600&auto=format&fit=crop&q=60',5000,'Jus belimbing segar tanpa gula.','Minuman','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587'),
  ('6a9a9e0d98edf4fb47cec6e6','6a788e2603e5131f3f444be9','Somay','https://images.unsplash.com/photo-1562967914-608f82629710?w=600&auto=format&fit=crop&q=60',7000,'Somay kukus dengan saus kacang.','Snack','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587'),
  ('6a9a9e0d98edf4fb47cec6e7','6a788e2603e5131f3f444be9','Kue Pancong','https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&auto=format&fit=crop&q=60',3000,'Kue pancong gurih dengan parutan kelapa.','Snack','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587'),
  ('6a9a9e0d98edf4fb47cec6e8','6a788e2603e5131f3f444be9','Wedang Jahe','https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&auto=format&fit=crop&q=60',4000,'Wedang jahe hangat dengan gula merah.','Minuman','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587'),
  ('6a9a9e0d98edf4fb47cec6e9','6a788e2603e5131f3f444be9','Bakwan Udang','https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop&q=60',4000,'Bakwan udang renyah dengan cabai.','Snack','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587'),

  -- XI-TITL (bea)
  ('6a9a9e0d98edf4fb47cec6ea','6a788e2603e5131f3f444bea','Nasi Padang','https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&auto=format&fit=crop&q=60',15000,'Nasi Padang dengan rendang dan sayur.','Makanan','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587'),
  ('6a9a9e0d98edf4fb47cec6eb','6a788e2603e5131f3f444bea','Mie Kocok','https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&auto=format&fit=crop&q=60',12000,'Mie kocok dengan kikil dan kuah kaldu.','Makanan','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587'),
  ('6a9a9e0d98edf4fb47cec6ec','6a788e2603e5131f3f444bea','Kue Putu','https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=600&auto=format&fit=crop&q=60',2000,'Kue putu dengan isian gula merah dan kelapa.','Snack','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587'),
  ('6a9a9e0d98edf4fb47cec6ed','6a788e2603e5131f3f444bea','Tempe Bacem','https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop&q=60',3000,'Tempe bacem manis gurih khas Jawa.','Snack','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587'),
  ('6a9a9e0d98edf4fb47cec6ee','6a788e2603e5131f3f444bea','Es Soda Gembira','https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&auto=format&fit=crop&q=60',7000,'Es soda dengan sirup dan es krim.','Minuman','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587'),
  ('6a9a9e0d98edf4fb47cec6ef','6a788e2603e5131f3f444bea','Jus Sirsak','https://images.unsplash.com/photo-1613478223719-2ab802602423?w=600&auto=format&fit=crop&q=60',6000,'Jus sirsak segar dengan susu.','Minuman','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587'),
  ('6a9a9e0d98edf4fb47cec6f0','6a788e2603e5131f3f444bea','Lontong Isi','https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&auto=format&fit=crop&q=60',5000,'Lontong isi sayur dan telur.','Snack','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587'),
  ('6a9a9e0d98edf4fb47cec6f1','6a788e2603e5131f3f444bea','Kue Nastar','https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&auto=format&fit=crop&q=60',4000,'Kue nastar dengan selai nanas.','Snack','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587'),
  ('6a9a9e0d98edf4fb47cec6f2','6a788e2603e5131f3f444bea','Bandrek','https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&auto=format&fit=crop&q=60',4000,'Bandrek hangat dengan jahe dan gula merah.','Minuman','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587'),
  ('6a9a9e0d98edf4fb47cec6f3','6a788e2603e5131f3f444bea','Roti Isi','https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&auto=format&fit=crop&q=60',5000,'Roti isi coklat atau keju.','Snack','2026-09-04 10:31:41.587','2026-09-04 10:31:41.587');

-- ---------------------------------------------------------------------
--  users
-- ---------------------------------------------------------------------
CREATE TABLE `users` (
  `id`         CHAR(24)     NOT NULL,
  `name`       VARCHAR(255) NOT NULL,
  `username`   VARCHAR(255) NOT NULL,
  `password`   VARCHAR(255) NOT NULL,
  `role`       ENUM('user','admin') NOT NULL DEFAULT 'user',
  `created_at` DATETIME(3)  NOT NULL,
  `updated_at` DATETIME(3)  NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_username_unique` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `users`
  (`id`, `name`, `username`, `password`, `role`, `created_at`, `updated_at`)
VALUES
  ('6a964671a3b0c1a6a2ec4fc6','Dedy As','dedyas','03120900','admin','2026-09-01 03:28:49.316','2026-09-01 03:28:49.316'),
  ('6a964671a3b0c1a6a2ec4fc7','Admin 1','admin','adminadmin','admin','2026-09-01 03:28:49.320','2026-09-01 03:28:49.320'),
  ('6a964671a3b0c1a6a2ec4fc8','Admin X','adminx','admin123','admin','2026-09-01 03:28:49.320','2026-09-01 03:28:49.320'),
  ('6a964671a3b0c1a6a2ec4fc9','user test 1','user','123456','user','2026-09-01 03:28:49.320','2026-09-01 03:28:49.320'),
  ('6aa03cd193cd7ddc84d32094','Amrul Bin Taro','amrul.liebels','ayopresentasi','user','2026-09-08 16:50:25.955','2026-09-08 16:50:25.955'),
  ('6aa03e3393cd7ddc84d32095','Gafur Newmana','gafur777','requestlagupak','user','2026-09-08 16:56:19.915','2026-09-08 16:56:19.915'),
  ('6aa21c6c3f8e308ff8cd31c7','Alzero Rp','alzarorp','alzaroganteng','user','2026-09-10 02:56:44.134','2026-09-10 02:56:44.134');

-- ---------------------------------------------------------------------
--  orders
--  NOTE: orders whose item_id was not present in `items` were excluded.
-- ---------------------------------------------------------------------
CREATE TABLE `orders` (
  `id`         CHAR(24)     NOT NULL,
  `item_id`    CHAR(24)     NOT NULL,
  `name`       VARCHAR(255) NOT NULL,
  `contact`    VARCHAR(255) NOT NULL,
  `class_name` VARCHAR(50)  NOT NULL,
  `note`       TEXT         NOT NULL,
  `status`     ENUM('pending','approved','rejected') NOT NULL DEFAULT 'pending',
  `created_at` DATETIME(3)  NOT NULL,
  `updated_at` DATETIME(3)  NOT NULL,
  PRIMARY KEY (`id`),
  KEY `orders_item_id_index` (`item_id`),
  CONSTRAINT `orders_item_id_foreign`
    FOREIGN KEY (`item_id`) REFERENCES `items`(`id`)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `orders`
  (`id`, `item_id`, `name`, `contact`, `class_name`, `note`, `status`, `created_at`, `updated_at`)
VALUES
  ('6aa035cc9b3b3ccc8611040f','6a9a9e0d98edf4fb47cec6b4','Rizal, Dika','081211005944','XI TKJ 2','Tolong digoreng garing, gress dari penggorengan.','approved','2026-09-08 16:20:28.100','2026-09-08 16:20:28.100'),
  ('6aa035cc9b3b3ccc86110410','6a9a9e0d98edf4fb47cec6a1','Lintang Aisa Rani','081211005944','XII DKV','Saus mayonnaise disatuin sama saus pedas.','pending','2026-09-08 16:20:28.100','2026-09-08 16:20:28.100'),
  ('6aa035cc9b3b3ccc86110416','6a9a9e0d98edf4fb47cec6fb','Adzan Ahlil Fiqri (abun)','081211005944','XI RPL','Saus mayonnaise disatuin sama saus pedas.','pending','2026-09-08 16:20:28.100','2026-09-08 16:20:28.100'),
  ('6aa035cc9b3b3ccc86110417','6a9a9e0d98edf4fb47cec6b0','Aryo Ajisadewo','081211005944','XI RPL','Saus mayonnaise disatuin sama saus pedas.','rejected','2026-09-08 16:20:28.101','2026-09-08 16:20:28.101'),
  ('6aa035cc9b3b3ccc8611041d','6a9a9e0d98edf4fb47cec6d7','Syeera dan Callyla','081211005944','XII RPL','Pakai sedotan dan cup double biar gak cepat meleleh.','pending','2026-09-08 16:20:28.101','2026-09-08 16:20:28.101'),
  ('6aa035cc9b3b3ccc8611041e','6a9a9e0d98edf4fb47cec6f9','Fadhly Cahyo Wiyono','081211005944','XI TKJ 1','Saus mayonnaise disatuin sama saus pedas.','pending','2026-09-08 16:20:28.101','2026-09-08 16:20:28.101'),
  ('6aa035cc9b3b3ccc86110421','6a9a9e0d98edf4fb47cec6f0','Oka Julyan Pattimura','081211005944','XII RPL','Kuahnya dipisah biar gak mengembang.','approved','2026-09-08 16:20:28.101','2026-09-08 16:20:28.101'),
  ('6aa035cc9b3b3ccc86110423','6a9a9e0d98edf4fb47cec6a6','Ulyafiqah Luthfiyyah Fauzie','081211005944','XII RPL','Plastik diikat kencang biar gak tumpah.','rejected','2026-09-08 16:20:28.101','2026-09-08 16:20:28.101'),
  ('6aa035cc9b3b3ccc86110424','6a9a9e0d98edf4fb47cec6b7','Irfan Azka Syamil','081211005944','XII RPL','Sambal kecapnya minta double ya.','pending','2026-09-08 16:20:28.101','2026-09-08 16:20:28.101'),
  ('6aa035cc9b3b3ccc86110425','6a9a9e0d98edf4fb47cec6bb','Muhammad Rakha Meivcky Pratama','081211005944','XII TKJ','Tolong digoreng garing, gress dari penggorengan.','pending','2026-09-08 16:20:28.101','2026-09-08 16:20:28.101'),
  ('6aa035cc9b3b3ccc86110428','6a9a9e0d98edf4fb47cec6a5','Josias Johan Pelupessy','081211005944','XII SIJA','Pedas sedang, bumbu kacangnya dibanyakin ya kak.','pending','2026-09-08 16:20:28.101','2026-09-08 16:20:28.101'),
  ('6aa035cc9b3b3ccc86110429','6a9a9e0d98edf4fb47cec69f','Muhammad Al Zufar & Ridwan','081211005944','XI TKJ 2','Saus mayonnaise disatuin sama saus pedas.','approved','2026-09-08 16:20:28.101','2026-09-08 16:20:28.101'),
  ('6aa035cc9b3b3ccc8611042b','6a9a9e0d98edf4fb47cec6f8','Anggi Putri Kinanti','081211005944','XI DKV','Manisnya sedikit aja (less sugar), es batu dikurangi.','approved','2026-09-08 16:20:28.101','2026-09-08 16:20:28.101'),
  ('6aa035cc9b3b3ccc8611042c','6a9a9e0d98edf4fb47cec6e6','Lovega Callista Syah','081211005944','XII RPL','Sambal kecapnya minta double ya.','rejected','2026-09-08 16:20:28.101','2026-09-08 16:20:28.101'),
  ('6aa035cc9b3b3ccc8611042e','6a9a9e0d98edf4fb47cec6cb','Fadhly Cahyo Wiyono','081211005944','XI TKJ 1','Minta cabai rawit hijau yang banyak.','pending','2026-09-08 16:20:28.101','2026-09-08 16:20:28.101'),
  ('6aa035cc9b3b3ccc8611042f','6a9a9e0d98edf4fb47cec6d5','Rizal, Dika','081211005944','XI TKJ 2','Pedas sedang, bumbu kacangnya dibanyakin ya kak.','pending','2026-09-08 16:20:28.101','2026-09-08 16:20:28.101'),
  ('6aa035cc9b3b3ccc86110431','6a9a9e0d98edf4fb47cec6a2','Oka Julyan Pattimura','081211005944','XII RPL','Tolong digoreng garing, gress dari penggorengan.','approved','2026-09-08 16:20:28.101','2026-09-08 16:20:28.101'),
  ('6aa035cc9b3b3ccc86110432','6a9a9e0d98edf4fb47cec6ec','Putra Andriansyah','081211005944','XII RPL','Plastik diikat kencang biar gak tumpah.','pending','2026-09-08 16:20:28.101','2026-09-08 16:20:28.101'),
  ('6aa035cc9b3b3ccc86110433','6a9a9e0d98edf4fb47cec6fd','Ulyafiqah Luthfiyyah Fauzie','081211005944','XII RPL','Saus mayonnaise disatuin sama saus pedas.','approved','2026-09-08 16:20:28.101','2026-09-08 16:20:28.101'),
  ('6aa035cc9b3b3ccc8611043b','6a9a9e0d98edf4fb47cec6b8','Anggi Putri Kinanti','081211005944','XI DKV','Minta cabai rawit hijau yang banyak.','rejected','2026-09-08 16:20:28.102','2026-09-08 16:20:28.102'),
  ('6aa035cc9b3b3ccc8611043c','6a9a9e0d98edf4fb47cec6e7','Lovega Callista Syah','081211005944','XII RPL','Jangan pakai sayur, tambah saus sambal.','rejected','2026-09-08 16:20:28.102','2026-09-08 16:20:28.102'),
  ('6aa035cc9b3b3ccc86110440','6a9a9e0d98edf4fb47cec6a4','Lintang Aisa Rani','081211005944','XII DKV','Minta cabai rawit hijau yang banyak.','approved','2026-09-08 16:20:28.102','2026-09-08 16:20:28.102'),
  ('6aa035cc9b3b3ccc86110442','6a9a9e0d98edf4fb47cec6fa','Putra Andriansyah','081211005944','XII RPL','Pedas sedang, bumbu kacangnya dibanyakin ya kak.','rejected','2026-09-08 16:20:28.102','2026-09-08 16:20:28.102'),
  ('6aa035cc9b3b3ccc86110443','6a9a9e0d98edf4fb47cec6c9','Ulyafiqah Luthfiyyah Fauzie','081211005944','XII RPL','Manisnya sedikit aja (less sugar), es batu dikurangi.','approved','2026-09-08 16:20:28.102','2026-09-08 16:20:28.102'),
  ('6aa035cc9b3b3ccc86110445','6a9a9e0d98edf4fb47cec6b3','Muhammad Rakha Meivcky Pratama','081211005944','XII TKJ','Plastik diikat kencang biar gak tumpah.','approved','2026-09-08 16:20:28.102','2026-09-08 16:20:28.102'),
  ('6aa035cc9b3b3ccc86110446','6a9a9e0d98edf4fb47cec6bd','Adzan Ahlil Fiqri (abun)','081211005944','XI RPL','Kuahnya dipisah biar gak mengembang.','approved','2026-09-08 16:20:28.102','2026-09-08 16:20:28.102'),
  ('6aa035cc9b3b3ccc86110447','6a9a9e0d98edf4fb47cec6a4','Aryo Ajisadewo','081211005944','XI RPL','Plastik diikat kencang biar gak tumpah.','pending','2026-09-08 16:20:28.102','2026-09-08 16:20:28.102'),
  ('6aa035cc9b3b3ccc86110448','6a9a9e0d98edf4fb47cec6e0','Josias Johan Pelupessy','081211005944','XII SIJA','Jangan pakai sayur, tambah saus sambal.','rejected','2026-09-08 16:20:28.102','2026-09-08 16:20:28.102'),
  ('6aa035cc9b3b3ccc86110449','6a9a9e0d98edf4fb47cec69a','Muhammad Al Zufar & Ridwan','081211005944','XI TKJ 2','Jangan pakai sayur, tambah saus sambal.','pending','2026-09-08 16:20:28.102','2026-09-08 16:20:28.102'),
  ('6aa035cc9b3b3ccc8611044b','6a9a9e0d98edf4fb47cec6ab','Anggi Putri Kinanti','081211005944','XI DKV','Sambal kecapnya minta double ya.','approved','2026-09-08 16:20:28.102','2026-09-08 16:20:28.102');

-- =====================================================================
--  End of file
-- =====================================================================