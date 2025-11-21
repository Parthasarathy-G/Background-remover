import { removeBackground } from '@imgly/background-removal';

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing background remover...');

    // DOM Elements
    const fileInput = document.getElementById('fileInput');
    const dropZone = document.getElementById('dropZone');
    const uploadSection = document.getElementById('uploadSection');
    const processingSection = document.getElementById('processingSection');
    const resultSection = document.getElementById('resultSection');
    const originalImage = document.getElementById('originalImage');
    const processedImage = document.getElementById('processedImage');
    const downloadBtn = document.getElementById('downloadBtn');
    const newImageBtn = document.getElementById('newImageBtn');

    // Debug: Check if elements exist
    console.log('Elements found:', {
        fileInput: !!fileInput,
        dropZone: !!dropZone,
        uploadSection: !!uploadSection,
        processingSection: !!processingSection,
        resultSection: !!resultSection,
        originalImage: !!originalImage,
        processedImage: !!processedImage,
        downloadBtn: !!downloadBtn,
        newImageBtn: !!newImageBtn
    });

    if (!fileInput || !dropZone) {
        console.error('Critical elements not found!');
        return;
    }

    // State
    let currentImageBlob = null;
    let currentFileName = '';

    // Event Listeners
    dropZone.addEventListener('click', () => {
        console.log('Drop zone clicked');
        fileInput.click();
    });

    fileInput.addEventListener('change', handleFileSelect);
    newImageBtn.addEventListener('click', resetApp);
    downloadBtn.addEventListener('click', downloadImage);

    // Drag and Drop Events
    dropZone.addEventListener('dragover', handleDragOver);
    dropZone.addEventListener('dragleave', handleDragLeave);
    dropZone.addEventListener('drop', handleDrop);

    console.log('Event listeners attached successfully');

    function handleDragOver(e) {
        e.preventDefault();
        e.stopPropagation();
        dropZone.classList.add('dragover');
        console.log('Drag over');
    }

    function handleDragLeave(e) {
        e.preventDefault();
        e.stopPropagation();
        dropZone.classList.remove('dragover');
        console.log('Drag leave');
    }

    function handleDrop(e) {
        e.preventDefault();
        e.stopPropagation();
        dropZone.classList.remove('dragover');
        console.log('File dropped');

        const files = e.dataTransfer.files;
        if (files.length > 0) {
            const file = files[0];
            console.log('File:', file.name, file.type);
            if (file.type.startsWith('image/')) {
                processImage(file);
            } else {
                alert('Please drop an image file');
            }
        }
    }

    function handleFileSelect(e) {
        const file = e.target.files[0];
        console.log('File selected:', file?.name);
        if (file) {
            processImage(file);
        }
    }

    async function processImage(file) {
        console.log('Processing image:', file.name);
        currentFileName = file.name.replace(/\.[^/.]+$/, '') + '-no-bg.png';

        // Show original image
        const reader = new FileReader();
        reader.onload = (e) => {
            originalImage.src = e.target.result;
            console.log('Original image loaded');
        };
        reader.readAsDataURL(file);

        // Show processing state
        uploadSection.classList.add('hidden');
        processingSection.classList.remove('hidden');
        console.log('Switched to processing view');

        try {
            console.log('Starting background removal...');
            // Remove background
            const blob = await removeBackground(file, {
                progress: (key, current, total) => {
                    console.log(`Progress - ${key}: ${current}/${total}`);
                }
            });

            console.log('Background removed successfully');
            currentImageBlob = blob;

            // Display result
            const url = URL.createObjectURL(blob);
            processedImage.src = url;

            // Show result section
            processingSection.classList.add('hidden');
            resultSection.classList.remove('hidden');
            console.log('Switched to result view');

        } catch (error) {
            console.error('Error removing background:', error);
            alert('Failed to remove background. Please try another image.');
            resetApp();
        }
    }

    function downloadImage() {
        console.log('Download clicked');
        if (!currentImageBlob) {
            console.warn('No image to download');
            return;
        }

        const url = URL.createObjectURL(currentImageBlob);
        const a = document.createElement('a');
        a.href = url;
        a.download = currentFileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        console.log('Download initiated:', currentFileName);
    }

    function resetApp() {
        console.log('Resetting app');
        // Reset state
        currentImageBlob = null;
        currentFileName = '';
        fileInput.value = '';

        // Reset UI
        uploadSection.classList.remove('hidden');
        processingSection.classList.add('hidden');
        resultSection.classList.add('hidden');

        // Clear images
        originalImage.src = '';
        processedImage.src = '';
    }
});

// Prevent default drag behavior on the whole document
document.addEventListener('dragover', (e) => {
    e.preventDefault();
});

document.addEventListener('drop', (e) => {
    e.preventDefault();
});
