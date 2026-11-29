const DB_NAME = 'ChordEditorManualDB';
const STORE_NAME = 'manual_files';
const DB_VERSION = 1;
const MANUAL_KEY = 'original_manual_pdf';
const META_KEY = 'original_manual_meta';

export interface ManualFileMeta {
  fileName: string;
  fileSize: number;
  fileType: string;
  updatedAt: string;
}

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('IndexedDB não é suportado neste navegador.'));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };

    request.onsuccess = () => {
      resolve(request.result);
    };

    request.onerror = () => {
      reject(request.error);
    };
  });
}

export async function saveOriginalPdf(file: File | Blob, customName?: string): Promise<ManualFileMeta> {
  const db = await openDB();
  const fileName = customName || (file instanceof File ? file.name : 'Manual-de-Edicao-de-Cifras-e-Videoaulas.pdf');
  const meta: ManualFileMeta = {
    fileName,
    fileSize: file.size,
    fileType: file.type || 'application/pdf',
    updatedAt: new Date().toISOString(),
  };

  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);

    store.put(file, MANUAL_KEY);
    store.put(meta, META_KEY);

    tx.oncomplete = () => resolve(meta);
    tx.onerror = () => reject(tx.error);
  });
}

export async function getOriginalPdf(): Promise<{ blob: Blob; meta: ManualFileMeta } | null> {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);

      const fileReq = store.get(MANUAL_KEY);
      const metaReq = store.get(META_KEY);

      tx.oncomplete = () => {
        const file = fileReq.result as Blob | undefined;
        const meta = metaReq.result as ManualFileMeta | undefined;

        if (file) {
          resolve({
            blob: file,
            meta: meta || {
              fileName: 'Manual-de-Edicao-de-Cifras-e-Videoaulas.pdf',
              fileSize: file.size,
              fileType: file.type || 'application/pdf',
              updatedAt: new Date().toISOString(),
            },
          });
        } else {
          resolve(null);
        }
      };

      tx.onerror = () => reject(tx.error);
    });
  } catch (e) {
    console.error('Erro ao buscar PDF do IndexedDB:', e);
    return null;
  }
}

export async function deleteOriginalPdf(): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.delete(MANUAL_KEY);
    store.delete(META_KEY);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function downloadStoredPdf(): Promise<boolean> {
  const data = await getOriginalPdf();
  if (data) {
    const url = URL.createObjectURL(data.blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = data.meta.fileName || 'Manual-de-Edicao-de-Cifras-e-Videoaulas.pdf';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 1000);
    return true;
  }

  // Verifica se existe o arquivo estático no servidor público
  try {
    const res = await fetch('/manual-de-edicao.pdf', { method: 'HEAD' });
    if (res.ok) {
      const a = document.createElement('a');
      a.href = '/manual-de-edicao.pdf';
      a.download = 'Manual-de-Edicao-de-Cifras-e-Videoaulas.pdf';
      document.body.appendChild(a);
      a.click();
      setTimeout(() => document.body.removeChild(a), 1000);
      return true;
    }
  } catch {
    // continua se não houver arquivo estático
  }

  return false;
}
