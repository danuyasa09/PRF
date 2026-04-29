<?php
include 'config.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    $rating = isset($data['rating']) ? (int)$data['rating'] : 0;
    $comment = isset($data['comment']) ? mysqli_real_escape_string($conn, $data['comment']) : '';

    if ($rating > 0 && !empty($comment)) {
        $sql = "INSERT INTO comments (rating, comment) VALUES ($rating, '$comment')";
        
        if (mysqli_query($conn, $sql)) {
            echo json_encode(['status' => 'success', 'message' => 'Komentar berhasil dikirim!']);
        } else {
            echo json_encode(['status' => 'error', 'message' => 'Gagal menyimpan ke database: ' . mysqli_error($conn)]);
        }
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Rating dan komentar tidak boleh kosong.']);
    }
} else {
    echo json_encode(['status' => 'error', 'message' => 'Metode tidak diizinkan.']);
}

mysqli_close($conn);
?>
