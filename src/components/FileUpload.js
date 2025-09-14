import React, { useState, useRef } from 'react';

const FileUpload = () => {
  const [uploadedFiles, setUploadedFiles] = useState([
    {
      id: 1,
      name: 'project-wireframes.fig',
      size: '2.3 MB',
      type: 'Design',
      timestamp: new Date(Date.now() - 3600000)
    },
    {
      id: 2,
      name: 'presentation-slides.pptx',
      size: '5.7 MB',
      type: 'Presentation',
      timestamp: new Date(Date.now() - 1800000)
    },
    {
      id: 3,
      name: 'api-documentation.pdf',
      size: '1.2 MB',
      type: 'Documentation',
      timestamp: new Date(Date.now() - 900000)
    }
  ]);
  
  const fileInputRef = useRef(null);

  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files);
    
    files.forEach(file => {
      const newFile = {
        id: Date.now() + Math.random(),
        name: file.name,
        size: formatFileSize(file.size),
        type: getFileType(file.name),
        timestamp: new Date()
      };
      setUploadedFiles(prev => [newFile, ...prev]);
    });
    
    // Reset input
    event.target.value = '';
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileType = (filename) => {
    const extension = filename.split('.').pop().toLowerCase();
    const typeMap = {
      'pdf': 'Documentation',
      'doc': 'Documentation',
      'docx': 'Documentation',
      'txt': 'Documentation',
      'fig': 'Design',
      'sketch': 'Design',
      'psd': 'Design',
      'png': 'Image',
      'jpg': 'Image',
      'jpeg': 'Image',
      'gif': 'Image',
      'svg': 'Image',
      'ppt': 'Presentation',
      'pptx': 'Presentation',
      'key': 'Presentation',
      'zip': 'Archive',
      'rar': 'Archive',
      'js': 'Code',
      'ts': 'Code',
      'jsx': 'Code',
      'tsx': 'Code',
      'py': 'Code',
      'java': 'Code',
      'cpp': 'Code',
      'c': 'Code'
    };
    return typeMap[extension] || 'File';
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'Design': return 'bg-pink-100 text-pink-800';
      case 'Presentation': return 'bg-blue-100 text-blue-800';
      case 'Documentation': return 'bg-green-100 text-green-800';
      case 'Image': return 'bg-purple-100 text-purple-800';
      case 'Code': return 'bg-orange-100 text-orange-800';
      case 'Archive': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'Design': return '🎨';
      case 'Presentation': return '📊';
      case 'Documentation': return '📄';
      case 'Image': return '🖼️';
      case 'Code': return '💻';
      case 'Archive': return '📦';
      default: return '📁';
    }
  };

  const downloadFile = (file) => {
    console.log(`Downloading file: ${file.name}`);
    // In a real app, this would trigger an actual download
    alert(`Downloading ${file.name}... (This is a mock action)`);
  };

  const deleteFile = (fileId) => {
    setUploadedFiles(prev => prev.filter(file => file.id !== fileId));
  };

  const formatTimestamp = (timestamp) => {
    return timestamp.toLocaleString([], { 
      month: 'short', 
      day: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center mb-4">
        <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center mr-3">
          <span className="text-red-600 text-lg">📂</span>
        </div>
        <h3 className="text-lg font-semibold text-gray-900">File Sharing</h3>
      </div>

      {/* Upload area */}
      <div className="mb-6">
        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 cursor-pointer transition-colors"
        >
          <div className="text-gray-400 mb-2">
            <svg className="mx-auto h-12 w-12" stroke="currentColor" fill="none" viewBox="0 0 48 48">
              <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <p className="text-gray-600 mb-1">Click to upload files</p>
          <p className="text-sm text-gray-500">or drag and drop</p>
          <p className="text-xs text-gray-400 mt-2">Supports: images, documents, code, designs</p>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          onChange={handleFileUpload}
          className="hidden"
          accept="*/*"
        />
      </div>

      {/* Files list */}
      <div>
        <h4 className="text-md font-semibold text-gray-900 mb-3">Uploaded Files</h4>
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {uploadedFiles.map(file => (
            <div
              key={file.id}
              className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:shadow-sm transition-shadow"
            >
              <div className="flex items-center space-x-3">
                <span className="text-lg">{getTypeIcon(file.type)}</span>
                <div>
                  <p className="text-sm font-medium text-gray-900">{file.name}</p>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-gray-500">{file.size}</span>
                    <span className={`text-xs px-2 py-1 rounded-full ${getTypeColor(file.type)}`}>
                      {file.type}
                    </span>
                    <span className="text-xs text-gray-400">
                      {formatTimestamp(file.timestamp)}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => downloadFile(file)}
                  className="text-blue-600 hover:text-blue-800 p-1"
                  title="Download"
                >
                  ⬇️
                </button>
                <button
                  onClick={() => deleteFile(file.id)}
                  className="text-red-500 hover:text-red-700 p-1"
                  title="Delete"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {uploadedFiles.length === 0 && (
        <div className="text-center text-gray-500 py-8">
          <p>No files uploaded yet. Upload your first file above! 📁</p>
        </div>
      )}

      <div className="mt-4 text-xs text-gray-500 text-center">
        📂 Secure upload and download of mockups, presentations, code snippets, and other assets
      </div>
    </div>
  );
};

export default FileUpload;
