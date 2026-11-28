/**
 * Universal File Upload & Document Intelligence Manager
 * Handles real client-side file reading, size & type validation, DataURL conversion,
 * preview generations, and metadata creation for Patient, Doctor, Lab, Hospital, and Pharmacy.
 */

export class FileUploadManager {
  static MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB limit
  static ALLOWED_MIME_TYPES = [
    'application/pdf',
    'image/jpeg',
    'image/png',
    'image/webp'
  ];

  /**
   * Validate a file for size and MIME type
   */
  static validateFile(file) {
    if (!file) {
      return { valid: false, error: 'কোনো ফাইল নির্বাচন করা হয়নি (No file selected)' };
    }

    if (file.size > this.MAX_FILE_SIZE_BYTES) {
      const sizeMB = (file.size / (1024 * 1024)).toFixed(1);
      return { 
        valid: false, 
        error: `ফাইলের আকার খুব বড় (${sizeMB} MB)। সর্বোচ্চ সীমা ১০ MB।` 
      };
    }

    const isValidType = this.ALLOWED_MIME_TYPES.some(type => 
      file.type === type || file.name.toLowerCase().endsWith(`.${type.split('/')[1]}`)
    );

    if (!isValidType) {
      return { 
        valid: false, 
        error: 'অননুমোদিত ফাইল ফরম্যাট। শুধুমাত্র PDF, JPG, বা PNG ফাইল আপলোড করা যাবে।' 
      };
    }

    return { valid: true, error: null };
  }

  /**
   * Read file as Data URL with progress callback
   */
  static readFileAsDataURL(file, onProgress) {
    return new Promise((resolve, reject) => {
      const validation = this.validateFile(file);
      if (!validation.valid) {
        return reject(new Error(validation.error));
      }

      const reader = new FileReader();

      reader.onprogress = (event) => {
        if (event.lengthComputable && onProgress) {
          const percent = Math.round((event.loaded / event.total) * 100);
          onProgress(percent);
        }
      };

      reader.onload = () => {
        const fileRecord = {
          id: `file-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
          name: file.name,
          size: (file.size / 1024).toFixed(1) + ' KB',
          sizeBytes: file.size,
          type: file.type.includes('pdf') ? 'pdf' : 'image',
          mimeType: file.type || 'application/octet-stream',
          dataUrl: reader.result,
          uploadedAt: new Date().toLocaleDateString('bn-BD') + ', ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          timestamp: Date.now()
        };
        resolve(fileRecord);
      };

      reader.onerror = (error) => {
        reject(new Error('ফাইল পড়তে ত্রুটি হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।'));
      };

      reader.readAsDataURL(file);
    });
  }

  /**
   * Trigger native browser download for a DataURL or blob
   */
  static downloadFile(dataUrl, filename) {
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = filename || 'medical_document.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
