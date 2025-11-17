// ===== COMMUNITY HUB PAGE =====

import { appState } from '../utils/state.js';
import { mockPosts, postComments } from '../data/mockData.js';
import { showNotification, formatRelativeTime, createModal, validateForm } from '../utils/ui.js';

export function renderCommunityHub() {
    const allPosts = [...mockPosts, ...appState.getPosts()];
    
    return `
        <div class="page" style="padding: 2rem 0;">
            <div class="container">
                <!-- Header -->
                <div style="margin-bottom: 2rem;">
                    <h1 style="font-size: 2rem; font-weight: 700; margin-bottom: 0.5rem;">
                        💬 Community Hub
                    </h1>
                    <p style="color: var(--gray-600);">
                        Connect with farmers, share knowledge, and learn best practices
                    </p>
                </div>
                
                <!-- Categories & Create Post -->
                <div class="grid grid-cols-4 mb-lg">
                    <button class="card text-center" onclick="filterByCategory('')" style="cursor: pointer; background: var(--primary-light);">
                        <div style="font-size: 2rem;">📋</div>
                        <div class="font-semibold">All Posts</div>
                    </button>
                    <button class="card text-center" onclick="filterByCategory('Best Practices')" style="cursor: pointer;">
                        <div style="font-size: 2rem;">✨</div>
                        <div class="font-semibold">Best Practices</div>
                    </button>
                    <button class="card text-center" onclick="filterByCategory('Market Trends')" style="cursor: pointer;">
                        <div style="font-size: 2rem;">📈</div>
                        <div class="font-semibold">Market Trends</div>
                    </button>
                    <button class="card text-center" onclick="filterByCategory('Pest Management')" style="cursor: pointer;">
                        <div style="font-size: 2rem;">🐛</div>
                        <div class="font-semibold">Pest Management</div>
                    </button>
                </div>
                
                <div class="mb-lg">
                    <button class="btn btn-primary btn-lg" style="width: 100%;" onclick="createNewPost()">
                        ✍️ Create New Post
                    </button>
                </div>
                
                <!-- Posts List -->
                <div id="postsList">
                    ${renderPosts(allPosts)}
                </div>
            </div>
        </div>
    `;
}

function renderPosts(posts) {
    if (posts.length === 0) {
        return `
            <div class="card text-center" style="padding: 3rem;">
                <div style="font-size: 3rem; margin-bottom: 1rem;">💬</div>
                <h3>No posts yet</h3>
                <p class="text-gray">Be the first to start a discussion!</p>
            </div>
        `;
    }
    
    return posts.map(post => `
        <div class="card mb-lg" style="cursor: pointer; transition: all 0.2s;" onclick="viewPost('${post.id}')">
            <div style="display: flex; gap: 1rem;">
                <!-- Upvote Section -->
                <div style="text-align: center; min-width: 60px;">
                    <button class="btn btn-ghost btn-sm" onclick="event.stopPropagation(); upvotePost('${post.id}')">
                        ⬆️
                    </button>
                    <div class="font-bold text-lg">${post.upvotes}</div>
                    <div class="text-sm text-gray">votes</div>
                </div>
                
                <!-- Post Content -->
                <div style="flex: 1;">
                    <div class="badge badge-primary mb-sm">${post.category}</div>
                    <h3 class="font-bold text-lg mb-sm">${post.title}</h3>
                    <p class="text-gray mb-md">${post.content}</p>
                    
                    <div style="display: flex; gap: 1.5rem; align-items: center; font-size: 0.875rem; color: var(--gray-500);">
                        <div>👤 ${post.author} <span class="badge badge-info" style="font-size: 0.7rem;">${post.authorRole}</span></div>
                        <div>🕒 ${formatRelativeTime(post.date)}</div>
                        <div>💬 ${(post.comments?.length || 0)} comments</div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

export function initCommunityHub() {
    // Filter by category
    window.filterByCategory = (category) => {
        const allPosts = [...mockPosts, ...appState.getPosts()];
        const filtered = category ? allPosts.filter(p => p.category === category) : allPosts;
        
        const postsList = document.getElementById('postsList');
        if (postsList) {
            postsList.innerHTML = renderPosts(filtered);
        }
    };
    
    // Create new post
    window.createNewPost = () => {
        createModal(
            '✍️ Create New Post',
            `
                <form id="newPostForm">
                    <div class="form-group">
                        <label class="form-label">Category</label>
                        <select class="form-select" id="postCategory" required>
                            <option value="">Select category...</option>
                            <option value="Best Practices">Best Practices</option>
                            <option value="Market Trends">Market Trends</option>
                            <option value="Pest Management">Pest Management</option>
                            <option value="Weather & Climate">Weather & Climate</option>
                            <option value="Equipment & Tools">Equipment & Tools</option>
                            <option value="General Discussion">General Discussion</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Title</label>
                        <input type="text" class="form-input" id="postTitle" placeholder="Enter a descriptive title..." required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Content</label>
                        <textarea class="form-textarea" id="postContent" rows="6" placeholder="Share your knowledge, ask questions, or start a discussion..." required></textarea>
                    </div>
                </form>
            `,
            `
                <button class="btn btn-ghost" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
                <button class="btn btn-primary" onclick="submitNewPost()">Post</button>
            `
        );
    };
    
    window.submitNewPost = () => {
        const category = document.getElementById('postCategory').value;
        const title = document.getElementById('postTitle').value;
        const content = document.getElementById('postContent').value;
        
        const validation = validateForm({ category, title, content }, {
            category: { required: true, label: 'Category' },
            title: { required: true, minLength: 10, label: 'Title' },
            content: { required: true, minLength: 20, label: 'Content' }
        });
        
        if (!validation.isValid) {
            showNotification(Object.values(validation.errors)[0], 'error');
            return;
        }
        
        appState.addPost({ category, title, content });
        document.querySelector('.modal-overlay').remove();
        showNotification('Post created successfully!', 'success');
        
        // Refresh posts
        const postsList = document.getElementById('postsList');
        if (postsList) {
            const allPosts = [...mockPosts, ...appState.getPosts()];
            postsList.innerHTML = renderPosts(allPosts);
        }
    };
    
    // Upvote post
    window.upvotePost = (postId) => {
        appState.upvotePost(postId);
        showNotification('Post upvoted!', 'success');
        
        // Refresh posts
        const postsList = document.getElementById('postsList');
        if (postsList) {
            const allPosts = [...mockPosts, ...appState.getPosts()];
            postsList.innerHTML = renderPosts(allPosts);
        }
    };
    
    // View post details
    window.viewPost = (postId) => {
        const allPosts = [...mockPosts, ...appState.getPosts()];
        const post = allPosts.find(p => p.id === postId);
        if (!post) return;
        
        const comments = post.comments || postComments[postId] || [];
        
        createModal(
            post.title,
            `
                <div class="mb-lg">
                    <div class="badge badge-primary mb-md">${post.category}</div>
                    <p style="line-height: 1.8; margin-bottom: 1rem;">${post.content}</p>
                    <div style="display: flex; gap: 1.5rem; font-size: 0.875rem; color: var(--gray-500); padding-top: 1rem; border-top: 1px solid var(--gray-200);">
                        <div>👤 ${post.author} <span class="badge badge-info" style="font-size: 0.7rem;">${post.authorRole}</span></div>
                        <div>🕒 ${formatRelativeTime(post.date)}</div>
                        <div>⬆️ ${post.upvotes} upvotes</div>
                    </div>
                </div>
                
                <div style="margin-bottom: 1.5rem;">
                    <h4 class="font-semibold mb-md">💬 Comments (${comments.length})</h4>
                    ${comments.length === 0 ? `
                        <div class="text-center text-gray" style="padding: 2rem;">
                            No comments yet. Be the first to comment!
                        </div>
                    ` : `
                        <div style="max-height: 300px; overflow-y: auto;">
                            ${comments.map(comment => `
                                <div class="card" style="background: var(--gray-50); margin-bottom: 0.75rem;">
                                    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.5rem;">
                                        <div class="font-semibold text-sm">${comment.author}</div>
                                        <div class="text-sm text-gray">${formatRelativeTime(comment.date)}</div>
                                    </div>
                                    <p class="text-sm">${comment.content}</p>
                                    ${comment.helpful ? '<div class="badge badge-success mt-sm" style="font-size: 0.7rem;">✓ Marked Helpful</div>' : ''}
                                </div>
                            `).join('')}
                        </div>
                    `}
                </div>
                
                <div>
                    <textarea class="form-textarea" id="newComment" placeholder="Write a comment..." rows="3"></textarea>
                </div>
            `,
            `
                <button class="btn btn-ghost" onclick="this.closest('.modal-overlay').remove()">Close</button>
                <button class="btn btn-primary" onclick="addComment('${postId}')">Add Comment</button>
            `
        );
    };
    
    window.addComment = (postId) => {
        const commentText = document.getElementById('newComment').value;
        
        if (!commentText || commentText.trim().length < 5) {
            showNotification('Please write a meaningful comment (at least 5 characters)', 'error');
            return;
        }
        
        appState.addComment(postId, commentText);
        document.querySelector('.modal-overlay').remove();
        showNotification('Comment added!', 'success');
    };
}
