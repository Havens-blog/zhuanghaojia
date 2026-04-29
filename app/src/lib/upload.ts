/** Shared image picker + upload utility. */

import * as ImagePicker from 'expo-image-picker';

export interface PickResult {
  uri: string;
  name: string;
  type: string;
}

/** Open camera or gallery and return a file result. */
export async function pickImage(
  source: 'camera' | 'library' = 'library',
): Promise<PickResult | null> {
  const method = source === 'camera'
    ? ImagePicker.launchCameraAsync
    : ImagePicker.launchImageLibraryAsync;

  const result = await method({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    quality: 0.8,
    allowsEditing: false,
  });

  if (result.canceled || !result.assets?.[0]) return null;

  const asset = result.assets[0];
  const uri = asset.uri;
  const name = uri.split('/').pop() || 'photo.jpg';
  const type = 'image/jpeg';

  return { uri, name, type };
}

/** Upload a file to the backend via multipart/form-data. */
export async function uploadFile(
  path: string,
  uri: string,
  fieldName: string = 'file',
  extraFields?: Record<string, string>,
): Promise<Response> {
  const { useAuthStore } = require('./stores') as typeof import('./stores');
  const token = useAuthStore.getState().token;

  const formData = new FormData();
  // @ts-expect-error React Native FormData supports uri
  formData.append(fieldName, { uri, name: uri.split('/').pop() || 'file', type: 'image/jpeg' });

  if (extraFields) {
    for (const [key, value] of Object.entries(extraFields)) {
      formData.append(key, value);
    }
  }

  const baseUrl = __DEV__ ? 'http://localhost:8000' : 'https://api.zhuanghaojia.com';

  return fetch(`${baseUrl}${path}`, {
    method: 'POST',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: formData,
  });
}
