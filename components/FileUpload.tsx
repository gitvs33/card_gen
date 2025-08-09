
import React from 'react';

interface FileUploadProps {
  id: string;
  onFileSelect: (result: string) => void;
  children: React.ReactNode;
}

export const FileUpload: React.FC<FileUploadProps> = ({ id, onFileSelect, children }) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (loadEvent) => {
        if (loadEvent.target && typeof loadEvent.target.result === 'string') {
          onFileSelect(loadEvent.target.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div>
      <label htmlFor={id} className="cursor-pointer">
        {children}
      </label>
      <input
        id={id}
        type="file"
        accept="image/png, image/jpeg, image/gif"
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  );
};