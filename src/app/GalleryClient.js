'use client';

import React, { useState } from 'react';

export default function GalleryClient() {
  const [imageUrl, setImageUrl] = useState('');
  const [previewSrc, setPreviewSrc] = useState(null);

  // Handle file input change (as before)
  const onFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    setPreviewSrc(url);

    // For demo only: set object URL
    setImageUrl(url);
  };

  // Handle URL input change
  const onUrlChange = (e) => {
    const url = e.target.value;
    setImageUrl(url);
    setPreviewSrc(url);
  };

  const tweetText = encodeURIComponent('Check out the image I uploaded!');
  const currentUrl =
    typeof window !== 'undefined' ? window.location.href.split('?')[0] : '';
  const twitterShareUrl = `https://twitter.com/intent/tweet?text=${tweetText}&url=${encodeURIComponent(
    currentUrl + '?image=' + imageUrl
  )}`;

  return (
    <>
      <h1 className="text-3xl font-bold mb-6">
        Upload Image or Enter Image URL and Tweet with Twitter Card Preview
      </h1>

      {/* File Upload Input */}
      <div className="mb-4">
        <label htmlFor="fileUpload" className="block font-semibold mb-1">
          Upload Image File
        </label>
        <input id="fileUpload" type="file" accept="image/*" onChange={onFileChange} />
      </div>

      {/* URL Input for Image */}
      <div className="mb-4">
        <label htmlFor="urlInput" className="block font-semibold mb-1">
          Or Enter Image URL
        </label>
        <input
          id="urlInput"
          type="url"
          placeholder="https://example.com/image.jpg"
          value={imageUrl}
          onChange={onUrlChange}
          className="w-full border rounded p-2"
        />
      </div>

      {/* Preview */}
      {previewSrc && (
        <>
          <p className="font-semibold text-lg mt-6">Image Preview:</p>
          <img
            src={previewSrc}
            alt="Preview"
            className="max-w-xs rounded-lg shadow-lg mt-2"
          />
        </>
      )}

      {/* Tweet Button */}
      {imageUrl && (
        <a
          href={twitterShareUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Tweet Image
        </a>
      )}

      <p className="mt-8 text-sm text-gray-500 max-w-md text-center">
        Note: Twitter Cards require publicly accessible image URLs to work properly.
      </p>
    </>
  );
}
