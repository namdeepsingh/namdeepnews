const errorMessage = document.getElementById('errorMessage');
const successMessage = document.getElementById('successMessage');

// Image preview
document.getElementById('articleImage').addEventListener('change', function () {
    const file = this.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            document.getElementById('imagePreview').src = e.target.result;
            document.getElementById('imagePreview').style.display = 'block';
            document.getElementById('uploadPlaceholder').style.display = 'none';
        };
        reader.readAsDataURL(file);
    }
});

// Submit article
document.getElementById('submitArticleBtn').addEventListener('click', async () => {
    const title = document.getElementById('articleTitle').value.trim();
    const author = document.getElementById('articleAuthor').value.trim();
    const category = document.getElementById('articleCategory').value;
    const body = document.getElementById('articleBody').value.trim();
    const imageFile = document.getElementById('articleImage').files[0];

    errorMessage.style.display = 'none';
    successMessage.style.display = 'none';

    if (!title || !author || !body) {
        errorMessage.textContent = "Please fill in all fields.";
        errorMessage.style.display = 'block';
        return;
    }

    const formData = new FormData();
    formData.append('title', title);
    formData.append('author', author);
    formData.append('category', category);
    formData.append('body', body);
    if (imageFile) formData.append('image', imageFile);

    try {
        const res = await fetch('/api/articles', {
            method: 'POST',
            body: formData
        });

        const data = await res.json();

        if (res.ok) {
            successMessage.textContent = "Article published successfully!";
            successMessage.style.display = 'block';
            // Clear form
            document.getElementById('articleTitle').value = '';
            document.getElementById('articleAuthor').value = '';
            document.getElementById('articleBody').value = '';
            document.getElementById('articleImage').value = '';
            document.getElementById('imagePreview').style.display = 'none';
            document.getElementById('uploadPlaceholder').style.display = 'flex';
            loadExistingArticles();
        } else {
            errorMessage.textContent = data.message;
            errorMessage.style.display = 'block';
        }
    } catch (err) {
        errorMessage.textContent = "Something went wrong. Try again.";
        errorMessage.style.display = 'block';
    }
});

// Load existing articles in sidebar
async function loadExistingArticles() {
    const res = await fetch('/api/articles');
    const articles = await res.json();
    const container = document.getElementById('existingArticles');

    container.innerHTML = articles.map(a => `
        <div class="existing-article-card">
            <strong>${a.title}</strong>
            <span>${a.category} • ${a.time}</span>
        </div>
    `).join('');
}

loadExistingArticles();