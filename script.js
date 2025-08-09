// Blog data - Sample blog posts
const blogPosts = [
    {
        id: 1,
        title: "The Future of Web Development: Trends to Watch in 2024",
        excerpt: "Explore the latest trends shaping the web development landscape, from AI integration to progressive web apps.",
        content: `
            <div class="modal-header">
                <img src="https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" alt="Web Development" class="modal-image">
                <h1>The Future of Web Development: Trends to Watch in 2024</h1>
                <div class="modal-meta">
                    <span class="modal-date">January 15, 2024</span>
                    <span class="modal-author">By Sarah Johnson</span>
                    <span class="modal-read-time">8 min read</span>
                </div>
            </div>
            <div class="modal-text">
                <p>The web development landscape is constantly evolving, and 2024 promises to bring exciting new trends that will reshape how we build and interact with web applications. As we move forward, developers need to stay ahead of the curve to create experiences that are not only functional but also engaging and accessible.</p>
                
                <h2>1. AI-Powered Development Tools</h2>
                <p>Artificial Intelligence is revolutionizing the way we write code. From intelligent code completion to automated testing, AI tools are becoming indispensable for modern developers. These tools help reduce development time while improving code quality and consistency.</p>
                
                <h2>2. Progressive Web Apps (PWAs)</h2>
                <p>PWAs continue to gain traction as they offer the best of both web and mobile applications. With improved offline capabilities, push notifications, and app-like experiences, PWAs are becoming the go-to solution for businesses looking to reach users across all platforms.</p>
                
                <h2>3. WebAssembly (WASM)</h2>
                <p>WebAssembly is enabling high-performance applications to run directly in the browser. This technology opens up new possibilities for complex applications like games, video editors, and scientific simulations to run with near-native performance.</p>
                
                <h2>4. Micro-Frontends Architecture</h2>
                <p>Large organizations are adopting micro-frontends to break down monolithic applications into smaller, manageable pieces. This approach enables teams to work independently while maintaining a cohesive user experience.</p>
                
                <p>As we navigate these trends, the key is to choose technologies that align with your project goals and team expertise. The future of web development is bright, and these trends will continue to shape how we create digital experiences.</p>
            </div>
        `,
        category: "technology",
        date: "2024-01-15",
        author: "Sarah Johnson",
        readTime: "8 min read",
        image: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        likes: 42,
        comments: 8
    },
    {
        id: 2,
        title: "Minimalist Living: Finding Peace in Simplicity",
        excerpt: "Discover how embracing minimalism can lead to a more fulfilling and peaceful lifestyle in our cluttered world.",
        content: `
            <div class="modal-header">
                <img src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" alt="Minimalist Living" class="modal-image">
                <h1>Minimalist Living: Finding Peace in Simplicity</h1>
                <div class="modal-meta">
                    <span class="modal-date">January 12, 2024</span>
                    <span class="modal-author">By Michael Chen</span>
                    <span class="modal-read-time">6 min read</span>
                </div>
            </div>
            <div class="modal-text">
                <p>In a world filled with constant stimulation and endless choices, minimalism offers a path to clarity and contentment. It's not about living with nothing; it's about living with intention and focusing on what truly matters.</p>
                
                <h2>The Philosophy Behind Minimalism</h2>
                <p>Minimalism is more than just a design aesthetic or a decluttering trend. It's a mindful approach to living that questions our relationship with material possessions and challenges the notion that more is always better.</p>
                
                <h2>Benefits of Minimalist Living</h2>
                <ul>
                    <li><strong>Reduced Stress:</strong> Fewer possessions mean less to organize, clean, and maintain.</li>
                    <li><strong>Financial Freedom:</strong> Buying less leads to saving more and reduced financial anxiety.</li>
                    <li><strong>Enhanced Focus:</strong> With fewer distractions, you can concentrate on your priorities.</li>
                    <li><strong>Environmental Impact:</strong> Consuming less reduces your ecological footprint.</li>
                </ul>
                
                <h2>Getting Started with Minimalism</h2>
                <p>Begin your minimalist journey by evaluating your possessions. Ask yourself: Does this item add value to my life? If the answer is no, consider letting it go. Start small with one room or category of items, and gradually expand your efforts.</p>
                
                <p>Remember, minimalism is personal. What works for one person may not work for another. The goal is to create a living space and lifestyle that supports your values and brings you joy.</p>
            </div>
        `,
        category: "lifestyle",
        date: "2024-01-12",
        author: "Michael Chen",
        readTime: "6 min read",
        image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        likes: 67,
        comments: 15
    },
    {
        id: 3,
        title: "Hidden Gems of Southeast Asia: A Traveler's Guide",
        excerpt: "Uncover the lesser-known destinations in Southeast Asia that offer authentic experiences away from the crowds.",
        content: `
            <div class="modal-header">
                <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" alt="Southeast Asia" class="modal-image">
                <h1>Hidden Gems of Southeast Asia: A Traveler's Guide</h1>
                <div class="modal-meta">
                    <span class="modal-date">January 10, 2024</span>
                    <span class="modal-author">By Emma Rodriguez</span>
                    <span class="modal-read-time">10 min read</span>
                </div>
            </div>
            <div class="modal-text">
                <p>Southeast Asia is renowned for its popular destinations like Bali, Bangkok, and Singapore. However, the region holds countless hidden treasures waiting to be discovered by adventurous travelers seeking authentic experiences.</p>
                
                <h2>1. Kampot, Cambodia</h2>
                <p>This charming riverside town is famous for its pepper plantations and colonial architecture. Kampot offers a relaxed atmosphere perfect for cycling through countryside villages and exploring nearby Bokor National Park.</p>
                
                <h2>2. Nusa Penida, Indonesia</h2>
                <p>Just a short boat ride from Bali, Nusa Penida remains relatively untouched by mass tourism. The island boasts dramatic cliffs, pristine beaches, and some of the best snorkeling spots in Indonesia.</p>
                
                <h2>3. Koh Rong Sanloem, Cambodia</h2>
                <p>This small island paradise offers crystal-clear waters and bioluminescent plankton. It's the perfect destination for digital detox and connecting with nature.</p>
                
                <h2>4. Hsipaw, Myanmar</h2>
                <p>A trekking paradise in Shan State, Hsipaw provides opportunities to hike through hill tribe villages and experience traditional Myanmar culture away from the tourist trail.</p>
                
                <h2>Travel Tips for Hidden Destinations</h2>
                <ul>
                    <li>Research local customs and dress codes before visiting</li>
                    <li>Learn basic phrases in the local language</li>
                    <li>Support local businesses and communities</li>
                    <li>Travel responsibly and respect the environment</li>
                </ul>
                
                <p>These hidden gems offer the chance to experience Southeast Asia's authentic beauty and culture. While they may require more effort to reach, the rewards are immeasurable for those willing to venture off the beaten path.</p>
            </div>
        `,
        category: "travel",
        date: "2024-01-10",
        author: "Emma Rodriguez",
        readTime: "10 min read",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        likes: 89,
        comments: 23
    },
    {
        id: 4,
        title: "The Art of User Interface Design: Creating Intuitive Experiences",
        excerpt: "Learn the fundamental principles of UI design that create seamless and engaging user experiences.",
        content: `
            <div class="modal-header">
                <img src="https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" alt="UI Design" class="modal-image">
                <h1>The Art of User Interface Design: Creating Intuitive Experiences</h1>
                <div class="modal-meta">
                    <span class="modal-date">January 8, 2024</span>
                    <span class="modal-author">By Alex Thompson</span>
                    <span class="modal-read-time">7 min read</span>
                </div>
            </div>
            <div class="modal-text">
                <p>User Interface (UI) design is the bridge between human and computer interaction. A well-designed interface can make the difference between a frustrating experience and a delightful one.</p>
                
                <h2>Core Principles of UI Design</h2>
                
                <h3>1. Clarity and Simplicity</h3>
                <p>The best interfaces are invisible to the user. They accomplish tasks without drawing attention to the mechanics of the interface itself. Strive for clarity in every element, from button labels to navigation structures.</p>
                
                <h3>2. Consistency</h3>
                <p>Consistency builds user confidence and reduces cognitive load. Use consistent patterns for similar actions, maintain visual hierarchy, and establish clear conventions throughout your design.</p>
                
                <h3>3. Feedback and Response</h3>
                <p>Users need to understand the result of their actions. Provide immediate feedback for interactions, clear error messages, and loading states to keep users informed.</p>
                
                <h2>Design Process Best Practices</h2>
                <ol>
                    <li><strong>Research:</strong> Understand your users' needs, goals, and pain points</li>
                    <li><strong>Wireframe:</strong> Create low-fidelity layouts to establish structure</li>
                    <li><strong>Prototype:</strong> Build interactive mockups to test functionality</li>
                    <li><strong>Test:</strong> Validate designs with real users</li>
                    <li><strong>Iterate:</strong> Refine based on feedback and data</li>
                </ol>
                
                <h2>Tools of the Trade</h2>
                <p>Modern UI designers have access to powerful tools like Figma, Sketch, and Adobe XD. These platforms enable collaborative design, component libraries, and seamless handoff to developers.</p>
                
                <p>Remember, great UI design is not about following trends blindly, but about solving real problems for real people. Focus on usability, accessibility, and creating meaningful experiences that serve your users' needs.</p>
            </div>
        `,
        category: "design",
        date: "2024-01-08",
        author: "Alex Thompson",
        readTime: "7 min read",
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        likes: 76,
        comments: 12
    },
    {
        id: 5,
        title: "Building Healthy Habits: A Scientific Approach",
        excerpt: "Discover evidence-based strategies for creating lasting positive changes in your daily routine.",
        content: `
            <div class="modal-header">
                <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" alt="Healthy Habits" class="modal-image">
                <h1>Building Healthy Habits: A Scientific Approach</h1>
                <div class="modal-meta">
                    <span class="modal-date">January 5, 2024</span>
                    <span class="modal-author">By Dr. Rachel Martinez</span>
                    <span class="modal-read-time">9 min read</span>
                </div>
            </div>
            <div class="modal-text">
                <p>Creating lasting change in our lives often feels like an uphill battle. However, research in behavioral psychology provides us with proven strategies for building habits that stick.</p>
                
                <h2>The Science of Habit Formation</h2>
                <p>Habits are formed through a neurological loop consisting of three parts: a cue (trigger), a routine (behavior), and a reward. Understanding this loop is crucial for both creating new habits and breaking old ones.</p>
                
                <h2>The 2-Minute Rule</h2>
                <p>Start new habits by making them so easy they take less than two minutes to complete. Want to read more? Start by reading one page per day. Want to exercise? Start by putting on your workout clothes. The key is to establish the behavior pattern first.</p>
                
                <h2>Environment Design</h2>
                <p>Your environment plays a crucial role in habit formation. Make good habits obvious and convenient while making bad habits invisible and difficult. If you want to eat healthier, place fruits and vegetables at eye level in your refrigerator.</p>
                
                <h2>Implementation Intentions</h2>
                <p>Research shows that people who make specific plans for when and where they will perform a new habit are more likely to follow through. Use the formula: "I will [BEHAVIOR] at [TIME] in [LOCATION]."</p>
                
                <h2>Habit Stacking</h2>
                <p>Attach new habits to existing ones. After you do [CURRENT HABIT], you will do [NEW HABIT]. This leverages the existing neural pathways of established habits to build new ones.</p>
                
                <h2>Common Pitfalls to Avoid</h2>
                <ul>
                    <li>Setting unrealistic expectations</li>
                    <li>Trying to change too many habits at once</li>
                    <li>Focusing on outcomes rather than systems</li>
                    <li>Giving up after a few missed days</li>
                </ul>
                
                <p>Remember, habit formation is a process, not an event. Be patient with yourself and focus on small, consistent improvements. The compound effect of these small changes will surprise you.</p>
            </div>
        `,
        category: "lifestyle",
        date: "2024-01-05",
        author: "Dr. Rachel Martinez",
        readTime: "9 min read",
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        likes: 134,
        comments: 28
    },
    {
        id: 6,
        title: "The Rise of Quantum Computing: Revolutionizing Technology",
        excerpt: "Explore how quantum computing is set to transform industries and solve previously impossible problems.",
        content: `
            <div class="modal-header">
                <img src="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" alt="Quantum Computing" class="modal-image">
                <h1>The Rise of Quantum Computing: Revolutionizing Technology</h1>
                <div class="modal-meta">
                    <span class="modal-date">January 3, 2024</span>
                    <span class="modal-author">By Prof. David Kumar</span>
                    <span class="modal-read-time">12 min read</span>
                </div>
            </div>
            <div class="modal-text">
                <p>Quantum computing represents one of the most significant technological breakthroughs of our time. Unlike classical computers that use bits, quantum computers use quantum bits (qubits) that can exist in multiple states simultaneously.</p>
                
                <h2>Understanding Quantum Mechanics</h2>
                <p>At the heart of quantum computing lie three fundamental principles: superposition, entanglement, and interference. These quantum phenomena allow quantum computers to process vast amounts of information simultaneously.</p>
                
                <h2>Current Applications</h2>
                <h3>Cryptography and Security</h3>
                <p>Quantum computers could potentially break current encryption methods while also enabling quantum cryptography for ultra-secure communications.</p>
                
                <h3>Drug Discovery</h3>
                <p>Pharmaceutical companies are using quantum computing to simulate molecular interactions, accelerating the drug discovery process and reducing costs.</p>
                
                <h3>Financial Modeling</h3>
                <p>Banks and investment firms are exploring quantum algorithms for portfolio optimization and risk analysis.</p>
                
                <h2>Challenges and Limitations</h2>
                <p>Quantum computers are extremely sensitive to environmental interference. They require near-absolute zero temperatures and sophisticated error correction systems. Current quantum computers are also limited in the number of qubits they can maintain coherently.</p>
                
                <h2>The Future Landscape</h2>
                <p>As quantum computers become more stable and scalable, we can expect breakthroughs in artificial intelligence, climate modeling, and materials science. The race for quantum supremacy continues among tech giants like IBM, Google, and emerging startups.</p>
                
                <p>While we're still in the early stages of quantum computing, the potential impact on society is immense. This technology could solve optimization problems that would take classical computers millennia to complete.</p>
            </div>
        `,
        category: "technology",
        date: "2024-01-03",
        author: "Prof. David Kumar",
        readTime: "12 min read",
        image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        likes: 98,
        comments: 17
    }
];

// Global variables
let currentPosts = [...blogPosts];
let postsToShow = 6;
let currentCategory = 'all';
let searchTerm = '';

// DOM elements
const blogGrid = document.getElementById('blogGrid');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const filterButtons = document.querySelectorAll('.filter-btn');
const modal = document.getElementById('postModal');
const modalBody = document.getElementById('modalBody');
const closeModal = document.getElementById('closeModal');
const mobileMenuBtn = document.getElementById('mobile-menu');
const navMenu = document.querySelector('.nav-menu');

// Initialize the blog
document.addEventListener('DOMContentLoaded', function() {
    renderBlogPosts();
    setupEventListeners();
    setupSmoothScrolling();
    updateLoadMoreButton();
});

// Render blog posts
function renderBlogPosts() {
    const postsToRender = currentPosts.slice(0, postsToShow);
    
    blogGrid.innerHTML = postsToRender.map(post => `
        <article class="blog-card fade-in" data-id="${post.id}">
            <img src="${post.image}" alt="${post.title}" class="blog-image" loading="lazy">
            <div class="blog-content">
                <div class="blog-meta">
                    <span class="blog-category">${post.category}</span>
                    <span class="blog-date">${formatDate(post.date)}</span>
                </div>
                <h3 class="blog-title">${post.title}</h3>
                <p class="blog-excerpt">${post.excerpt}</p>
                <div class="blog-footer">
                    <a href="#" class="read-more" data-id="${post.id}">
                        Read More <i class="fas fa-arrow-right"></i>
                    </a>
                    <div class="blog-stats">
                        <span><i class="fas fa-heart"></i> ${post.likes}</span>
                        <span><i class="fas fa-comment"></i> ${post.comments}</span>
                    </div>
                </div>
            </div>
        </article>
    `).join('');

    // Add click events to blog cards and read more links
    document.querySelectorAll('.blog-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.read-more')) {
                const postId = parseInt(card.dataset.id);
                openModal(postId);
            }
        });
    });

    document.querySelectorAll('.read-more').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const postId = parseInt(link.dataset.id);
            openModal(postId);
        });
    });
}

// Filter posts by category
function filterPosts(category) {
    currentCategory = category;
    applyFilters();
}

// Search posts
function searchPosts(term) {
    searchTerm = term.toLowerCase();
    applyFilters();
}

// Apply both filters and search
function applyFilters() {
    let filteredPosts = [...blogPosts];

    // Apply category filter
    if (currentCategory !== 'all') {
        filteredPosts = filteredPosts.filter(post => post.category === currentCategory);
    }

    // Apply search filter
    if (searchTerm) {
        filteredPosts = filteredPosts.filter(post => 
            post.title.toLowerCase().includes(searchTerm) ||
            post.excerpt.toLowerCase().includes(searchTerm) ||
            post.category.toLowerCase().includes(searchTerm) ||
            post.author.toLowerCase().includes(searchTerm)
        );
    }

    currentPosts = filteredPosts;
    postsToShow = 6; // Reset pagination
    renderBlogPosts();
    updateLoadMoreButton();

    // Show "no results" message if needed
    if (filteredPosts.length === 0) {
        blogGrid.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search" style="font-size: 3rem; color: var(--text-light); margin-bottom: 1rem;"></i>
                <h3>No articles found</h3>
                <p>Try adjusting your search or filter criteria</p>
            </div>
        `;
    }
}

// Load more posts
function loadMorePosts() {
    postsToShow += 3;
    renderBlogPosts();
    updateLoadMoreButton();
}

// Update load more button visibility
function updateLoadMoreButton() {
    if (postsToShow >= currentPosts.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'block';
    }
}

// Open modal with post content
function openModal(postId) {
    const post = blogPosts.find(p => p.id === postId);
    if (post) {
        modalBody.innerHTML = `
            ${post.content}
            <style>
                .modal-image {
                    width: 100%;
                    height: 300px;
                    object-fit: cover;
                    border-radius: 12px;
                    margin-bottom: 2rem;
                }
                .modal-meta {
                    display: flex;
                    gap: 2rem;
                    margin-bottom: 2rem;
                    padding-bottom: 1rem;
                    border-bottom: 1px solid var(--border-color);
                    color: var(--text-secondary);
                    font-size: 0.9rem;
                }
                .modal-text h1 {
                    font-size: 2.5rem;
                    margin-bottom: 1rem;
                    color: var(--text-primary);
                }
                .modal-text h2 {
                    font-size: 1.8rem;
                    margin: 2rem 0 1rem 0;
                    color: var(--text-primary);
                }
                .modal-text h3 {
                    font-size: 1.4rem;
                    margin: 1.5rem 0 0.75rem 0;
                    color: var(--text-primary);
                }
                .modal-text p {
                    margin-bottom: 1.5rem;
                    line-height: 1.8;
                    color: var(--text-secondary);
                }
                .modal-text ul, .modal-text ol {
                    margin: 1rem 0 1.5rem 2rem;
                    color: var(--text-secondary);
                }
                .modal-text li {
                    margin-bottom: 0.5rem;
                    line-height: 1.6;
                }
                .no-results {
                    grid-column: 1 / -1;
                    text-align: center;
                    padding: 4rem 2rem;
                    color: var(--text-secondary);
                }
            </style>
        `;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Close modal
function closeModalFunc() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Setup event listeners
function setupEventListeners() {
    // Filter buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterPosts(btn.dataset.category);
        });
    });

    // Search functionality
    searchBtn.addEventListener('click', () => {
        searchPosts(searchInput.value);
    });

    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchPosts(searchInput.value);
        }
    });

    searchInput.addEventListener('input', (e) => {
        if (e.target.value === '') {
            searchPosts('');
        }
    });

    // Load more button
    loadMoreBtn.addEventListener('click', loadMorePosts);

    // Modal functionality
    closeModal.addEventListener('click', closeModalFunc);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModalFunc();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModalFunc();
        }
    });

    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Newsletter subscription
    const newsletterBtn = document.querySelector('.newsletter-btn');
    const newsletterInput = document.querySelector('.newsletter-input');
    
    if (newsletterBtn && newsletterInput) {
        newsletterBtn.addEventListener('click', () => {
            const email = newsletterInput.value.trim();
            if (email && isValidEmail(email)) {
                showNotification('Thank you for subscribing!', 'success');
                newsletterInput.value = '';
            } else {
                showNotification('Please enter a valid email address.', 'error');
            }
        });
    }
}

// Setup smooth scrolling for navigation links
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Utility functions
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;
    
    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#6366f1'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: var(--shadow-lg);
        z-index: 3000;
        display: flex;
        align-items: center;
        gap: 1rem;
        animation: slideInRight 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });
    
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        padding: 0;
        line-height: 1;
    `;
}

// Add scroll effect to header
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'var(--white)';
        header.style.backdropFilter = 'none';
    }
});

// Add animation styles for notifications
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(notificationStyles);
