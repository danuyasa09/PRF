const descriptions = {
    'podcast': 'Belajar teknik vokal, pengaturan mixer audio, dan cara mendistribusikan konten ke platform digital.',
    'liputan': 'Teknik reportase lapangan, wawancara narasumber, dan pengambilan gambar berita secara cepat.',
    'talkshow': 'Manajemen studio, koordinasi host dengan bintang tamu, serta pengaturan multicam.',
    'film-pendek': 'Proses kreatif merangkai cerita fiksi dalam durasi singkat dengan estetika sinematik.',
    'dokumenter': 'Mempelajari cara menangkap realitas dan merangkainya menjadi narasi yang edukatif.',
    'video-klip': 'Visualisasi musik melalui gambar yang ritmis dan penuh eksperimen warna.',
    'sinematografi': 'Eksplorasi pencahayaan, komposisi frame, dan penggunaan lensa kamera profesional.'
};

function showDesc(id) {
    const overlay = document.getElementById('desc-overlay');
    const title = document.getElementById('desc-title');
    const text = document.getElementById('desc-text');

    // Mengubah ID menjadi judul yang rapi (contoh: film-pendek jadi Film Pendek)
    title.innerText = id.replace(/-/g, ' ').toUpperCase();
    text.innerText = descriptions[id];
    
    overlay.style.display = 'flex';
}

function hideDesc() {
    document.getElementById('desc-overlay').style.display = 'none';
}

function sharePage() {
    if (navigator.share) {
        navigator.share({
            title: 'Website Keren',
            text: 'Coba lihat website ini!',
            url: window.location.href
        })
        .then(() => console.log('Berhasil share'))
        .catch((error) => console.log('Error:', error));
    } else {
        alert('Browser tidak mendukung fitur share');
    }
}

// Tambahkan logika untuk mengirim komentar ke database
document.addEventListener('DOMContentLoaded', () => {
    const submitBtn = document.getElementById('submit-comment');
    const commentText = document.getElementById('comment-text');

    if (submitBtn) {
        submitBtn.addEventListener('click', () => {
            const ratingInput = document.querySelector('input[name="rating"]:checked');
            const comment = commentText.value.trim();

            if (!ratingInput) {
                alert('Silakan pilih rating (bintang) terlebih dahulu.');
                return;
            }

            if (comment === '') {
                alert('Silakan tulis komentar Anda.');
                return;
            }

            const rating = ratingInput.value;

            // Kirim data menggunakan Fetch API
            fetch('submit_comment.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    rating: rating,
                    comment: comment
                }),
            })
            .then(response => response.json())
            .then(data => {
                if (data.status === 'success') {
                    alert(data.message);
                    // Reset form
                    commentText.value = '';
                    ratingInput.checked = false;
                } else {
                    alert('Error: ' + data.message);
                }
            })
            .catch((error) => {
                console.error('Error:', error);
                alert('Terjadi kesalahan saat mengirim komentar.');
            });
        });
    }
});