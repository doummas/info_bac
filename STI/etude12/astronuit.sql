-- XAMPP-Lite
-- version 8.5.5
-- https://xampplite.sf.net/
--
-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 21, 2026 at 01:28 PM
-- Server version: 11.4.10-MariaDB-log
-- PHP Version: 8.5.5

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `astronuit`
--

-- --------------------------------------------------------

--
-- Table structure for table `instrument`
--

CREATE TABLE `instrument` (
  `Ref` varchar(5) NOT NULL,
  `Libelle` varchar(30) DEFAULT NULL,
  `PrixNuit` int(11) DEFAULT NULL,
  `Disponible` char(1) DEFAULT NULL CHECK (`Disponible` in ('O','N'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `instrument`
--

INSERT INTO `instrument` (`Ref`, `Libelle`, `PrixNuit`, `Disponible`) VALUES
('C001', 'Caméra planétaire', 20, 'O'),
('J001', 'Jumelles astronomiques', 8, 'O'),
('T001', 'Lunette astronomique', 15, 'O'),
('T002', 'Télescope Newton', 25, 'N');

-- --------------------------------------------------------

--
-- Table structure for table `membre`
--

CREATE TABLE `membre` (
  `Code` varchar(8) NOT NULL,
  `Nom` varchar(20) DEFAULT NULL,
  `Prenom` varchar(20) DEFAULT NULL,
  `Tel` varchar(8) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `membre`
--

INSERT INTO `membre` (`Code`, `Nom`, `Prenom`, `Tel`) VALUES
('12345678', 'Ben Ali', 'Sami', '22111333'),
('45067891', 'Gharbi', 'Youssef', '98765432'),
('90817263', 'Trabelsi', 'Ines', '55444222');

-- --------------------------------------------------------

--
-- Table structure for table `reservation`
--

CREATE TABLE `reservation` (
  `codemembre` varchar(8) DEFAULT NULL,
  `refinstrument` varchar(5) DEFAULT NULL,
  `dateres` date DEFAULT NULL,
  `dateret` date DEFAULT NULL,
  `modepaiement` varchar(100) DEFAULT NULL CHECK (`modepaiement` = 'espece' or `modepaiement` = 'carte')
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `instrument`
--
ALTER TABLE `instrument`
  ADD PRIMARY KEY (`Ref`);

--
-- Indexes for table `membre`
--
ALTER TABLE `membre`
  ADD PRIMARY KEY (`Code`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
