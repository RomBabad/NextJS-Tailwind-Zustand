import { RefObject } from 'react';

export const copyToClipboard = (text: string) => {
  navigator.clipboard
    .writeText(text)
    .then(() => {
      console.log('Текст скопирован в буфер обмена');
    })
    .catch((err) => {
      console.error('Ошибка при копировании текста: ', err);
    });
};

export const copyToClipboardForRef = (
  ref: RefObject<HTMLElement>,
  id?: string | number,
  onChange?: (id: string | number | null) => void
) => {
  if (ref?.current) {
    navigator.clipboard
      .writeText(ref.current.innerText)
      .then(() => {
        if (id && onChange) {
          onChange(id);
          setTimeout(() => onChange(null), 1000);
        }
      })
      .catch((err) => {
        console.error('Ошибка при копировании текста: ', err);
      });
  }
};
