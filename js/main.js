 let books = [];
        let currentSection = 'library';

        // Sahifa yuklanganda mavjud kitoblarni yuklash
        document.addEventListener('DOMContentLoaded', function() {
            loadSampleBooks();
            displayBooks();
        });

        // Namuna kitoblarni yuklash
        function loadSampleBooks() {
            const sampleBooks = [
                {
                    id: 1,
                    title: "O'tkan Kunlar",
                    author: "Abdulla Qodiriy",
                    content: "Bu romanining bosh qahramoni Otabek - yoshligida ta'lim olgan, lekin keyinchalik tijorat bilan shug'ullangan kishi. U o'z hayotida ko'plab qiyinchiliklar bilan duch keladi va o'z xalqining tarixiy o'tmishi haqida fikr yuritadi. Roman XIX asr oxiri va XX asr boshidagi O'zbekiston hayotini tasvirlaydi..."
                },
                {
                    id: 2,
                    title: "Mehrobdan Chayon",
                    author: "Abdulla Qodiriy",
                    content: "Bu asar XVIII asr oxiri va XIX asr boshidagi Toshkent hayotini tasvirlaydi. Asosiy voqealar Kukaldosh madrasasi atrofida rivojlanadi. Asar orqali muallif o'sha davrning ijtimoiy, siyosiy va ma'naviy masalalarini ko'rsatgan..."
                },
                {
                    id: 3,
                    title: "Sarob",
                    author: "Cho'lpon",
                    content: "Roman yoshlar sevgisi, yangi hayot va eski an'analar o'rtasidagi ziddiyatni tasvirlaydi. Bosh qahramon - yoshlik hissiyotlari bilan to'lgan, lekin hayot haqiqatlari bilan duch kelgan yigit. Asar psixologik tahlil bilan boy..."
                }
            ];
            books = sampleBooks;
        }

        // Bo'limlarni almashtirish
        function showSection(sectionName) {
            // Barcha bo'limlarni yashirish
            document.querySelectorAll('.section').forEach(section => {
                section.classList.remove('active');
            });
            
            // Barcha tugmalardan active klassini olib tashlash
            document.querySelectorAll('.nav-btn').forEach(btn => {
                btn.classList.remove('active');
            });

            // Tanlangan bo'limni ko'rsatish
            document.getElementById(sectionName).classList.add('active');
            event.target.classList.add('active');
            currentSection = sectionName;

            // Agar kutubxona bo'limi tanlangan bo'lsa, kitoblarni qayta yuklash
            if (sectionName === 'library') {
                displayBooks();
            }
        }

        // Yangi kitob qo'shish
        function addBook(event) {
            event.preventDefault();
            
            const title = document.getElementById('bookTitle').value;
            const author = document.getElementById('bookAuthor').value;
            const content = document.getElementById('bookContent').value;

            const newBook = {
                id: Date.now(),
                title: title,
                author: author,
                content: content
            };

            books.push(newBook);
            
            // Formani tozalash
            document.getElementById('bookTitle').value = '';
            document.getElementById('bookAuthor').value = '';
            document.getElementById('bookContent').value = '';

            alert('Kitob muvaffaqiyatli qo\'shildi!');
            
            // Kutubxona bo'limiga o'tish
            showSection('library');
            displayBooks();
        }

        // Kitoblarni ko'rsatish
        function displayBooks(booksToShow = books, containerId = 'booksGrid') {
            const container = document.getElementById(containerId);
            
            if (booksToShow.length === 0) {
                container.innerHTML = '<div class="no-books">Kitoblar topilmadi</div>';
                return;
            }

            container.innerHTML = booksToShow.map(book => `
                <div class="book-card">
                    <div class="book-title">${book.title}</div>
                    <div class="book-author">Muallif: ${book.author}</div>
                    <div class="book-content">${book.content.substring(0, 100)}...</div>
                    <div class="book-actions">
                        <button class="btn btn-primary" onclick="readBook(${book.id})">O'qish</button>
                        <button class="btn btn-secondary" onclick="previewBook(${book.id})">Ko'rib chiqish</button>
                        <button class="btn btn-danger" onclick="deleteBook(${book.id})">O'chirish</button>
                    </div>
                </div>
            `).join('');
        }

        // Kitobni o'qish
        function readBook(bookId) {
            const book = books.find(b => b.id === bookId);
            if (book) {
                document.getElementById('readerTitle').textContent = book.title;
                document.getElementById('readerContent').innerHTML = `
                    <p style="font-style: italic; color: #666; margin-bottom: 20px;">Muallif: ${book.author}</p>
                    <div style="white-space: pre-line;">${book.content}</div>
                `;
                document.getElementById('bookModal').style.display = 'block';
            }
        }

        // Kitobni ko'rib chiqish
        function previewBook(bookId) {
            const book = books.find(b => b.id === bookId);
            if (book) {
                alert(`Kitob: ${book.title}\nMuallif: ${book.author}\n\nBirinchi 200 ta belgi:\n${book.content.substring(0, 200)}...`);
            }
        }

        // Kitobni o'chirish
        function deleteBook(bookId) {
            if (confirm('Haqiqatan ham bu kitobni o\'chirmoqchimisiz?')) {
                books = books.filter(book => book.id !== bookId);
                displayBooks();
                
                // Agar qidiruv bo'limida bo'lsak, qidiruv natijalarini yangilash
                if (currentSection === 'search') {
                    searchBooks();
                }
            }
        }

        // Kitoblarni qidirish
        function searchBooks() {
            const query = document.getElementById('searchInput').value.toLowerCase().trim();
            
            if (query === '') {
                document.getElementById('searchResults').innerHTML = '<div class="no-books">Qidiruv uchun yuqorida kitob nomini kiriting</div>';
                return;
            }

            const filteredBooks = books.filter(book => 
                book.title.toLowerCase().includes(query)
            );

            displayBooks(filteredBooks, 'searchResults');
        }

        // Modalni yopish
        function closeModal() {
            document.getElementById('bookModal').style.display = 'none';
        }

        // Modal tashqarisiga bosilganda yopish
        window.onclick = function(event) {
            const modal = document.getElementById('bookModal');
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        }

        // Escape tugmasi bosilganda modalni yopish
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape') {
                closeModal();
            }
        });