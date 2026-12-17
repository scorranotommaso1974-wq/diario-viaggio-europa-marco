import { useRef, useState } from 'react';
import { Camera, Image as ImageIcon, Trash2 } from 'lucide-react';
import { PhotoKey } from '../types/diary';
import { compressImageFile } from '../utils/storage';

interface PhotoUploadCardProps {
  photoKey: PhotoKey;
  title: string;
  photoUrl?: string;
  onSavePhoto: (key: PhotoKey, dataUrl: string) => void;
  onDeletePhoto: (key: PhotoKey) => void;
}

export function PhotoUploadCard({
  photoKey,
  title,
  photoUrl,
  onSavePhoto,
  onDeletePhoto,
}: PhotoUploadCardProps) {
  const galleryRef = useRef<HTMLInputElement>(null);
  const cameraRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoading(true);
    try {
      const compressed = await compressImageFile(file);
      onSavePhoto(photoKey, compressed);
    } catch {
      // keep silent & calm
    } finally {
      setLoading(false);
      e.target.value = '';
    }
  }

  return (
    <div className="photo-box">
      <div style={{ fontWeight: 700, marginBottom: 10, color: '#2F6F92' }}>
        📷 {title}
      </div>

      <input
        ref={galleryRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />
      <input
        ref={cameraRef}
        type="file"
        accept="image/*"
        capture="environment"
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />

      {photoUrl ? (
        <div className="photo-preview-wrap">
          <img src={photoUrl} alt={title} className="photo-preview" />
          <div className="photo-actions">
            <button
              type="button"
              className="btn-ghost"
              onClick={() => galleryRef.current?.click()}
            >
              <ImageIcon size={18} />
              Cambia foto
            </button>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => onDeletePhoto(photoKey)}
            >
              <Trash2 size={18} />
              Rimuovi
            </button>
          </div>
        </div>
      ) : (
        <div>
          <p className="subtitle" style={{ marginBottom: 14 }}>
            {loading ? 'Sto salvando la foto...' : 'Scegli una foto dalla galleria o scattala ora'}
          </p>
          <div className="photo-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={() => cameraRef.current?.click()}
              disabled={loading}
            >
              <Camera size={20} />
              Scatta foto
            </button>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => galleryRef.current?.click()}
              disabled={loading}
            >
              <ImageIcon size={20} />
              Dalla galleria
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
