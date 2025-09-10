/*
 * Zenzt.js
 * Linked to Zenzt.html and Zenzt.css
 * Basic JavaScript header
 */


// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Your code here
    console.log('Zenzt.js loaded and linked to Zenzt.html and Zenzt.css');

    // Example: Change page route on button click
    document.getElementById('login-btn').addEventListener('click', function() {
        window.location.href = 'Login.html';
        
    });

    
});
