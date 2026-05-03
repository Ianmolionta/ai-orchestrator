require('dotenv').config();

module.exports = {
    // API Keys
    STICH_API_KEY: process.env.STICH_API_KEY || '',
    GEMINI_API_KEY: process.env.GEMINI_API_KEY || '',
    DEEPSEEK_API_KEY: process.env.DEEPSEEK_API_KEY || '',

    // Model configurations
    MODELS: {
        UI: 'stich-v1', // Ganti dengan model spesifik Stich jika ada
        FRONTEND: 'gemini-1.5-pro-latest',
        BACKEND: 'deepseek-coder'
    },

    // Environment
    ENV: process.env.NODE_ENV || 'development'
};
