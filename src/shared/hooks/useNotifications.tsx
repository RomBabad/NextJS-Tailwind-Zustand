'use client';

import {
  AlertTriangle,
  Bell,
  CheckCircle,
  Copy,
  Download,
  Heart,
  Info,
  Loader2,
  Mail,
  Save,
  Settings,
  Star,
  Trash2,
  Upload,
  User,
  XCircle,
} from 'lucide-react';
import { toast } from 'sonner';

import type React from 'react';

const schedule = (fn: () => void) => {
  queueMicrotask(fn); // микрозадача безопаснее, чем setTimeout(0)
};

export const useNotifications = () => {
  // _________________________ Системные уведомления _________________________
  const success = (message: string, description?: string) =>
    schedule(() => toast.success(message, { description, icon: <CheckCircle className="h-4 w-4" />, duration: 4000 }));

  const error = (message: string, description?: string) =>
    schedule(() => toast.error(message, { description, icon: <XCircle className="h-4 w-4" />, duration: 6000 }));

  const warning = (message: string, description?: string) =>
    schedule(() =>
      toast.warning(message, { description, icon: <AlertTriangle className="h-4 w-4" />, duration: 5000 })
    );

  const info = (message: string, description?: string) =>
    schedule(() => toast.info(message, { description, icon: <Info className="h-4 w-4" />, duration: 4000 }));

  // _________________________ Уведомления сохранеия _________________________
  const saveSuccess = () => {
    toast.success('Сохранено', {
      description: 'Изменения успешно сохранены',
      icon: <Save className="h-4 w-4" />,
    });
  };

  const saveError = () => {
    toast.error('Ошибка сохранения', {
      description: 'Не удалось сохранить изменения. Попробуйте еще раз',
      icon: <XCircle className="h-4 w-4" />,
      // action: {
      //   label: 'Повторить',
      //   onClick: () => saveSuccess(),
      // },
    });
  };

  // _________________________ Уведомления с перенаправлением _________________________
  const redirect = (
    redirectFn: () => void,
    text: string = 'Вы будете перенаправлены на другую страницу',
    milliseconds: number = 3000
  ) => {
    const toastId = toast.message('Перенаправление...', {
      description: text,
      icon: <Loader2 className="w-4 h-4 animate-spin text-gray-800" />,
    });
    setTimeout(() => {
      toast.dismiss(toastId);
      redirectFn();
    }, milliseconds);
  };

  const redirectTimer = (redirectFn: () => void, milliseconds: number = 3000, showCancel: boolean = false) => {
    let countdown = Math.floor(milliseconds / 1000);
    let isCancelled = false;

    const description = (sec: number) => (
      <span className="text-foreground">
        Вы будете перенаправлены через <strong>{sec}</strong> сек.
      </span>
    );

    const cancelAction = {
      label: 'Отменить',
      onClick: () => {
        isCancelled = true;
        // eslint-disable-next-line @typescript-eslint/no-use-before-define
        clearInterval(countdownInterval);
        // eslint-disable-next-line @typescript-eslint/no-use-before-define
        toast.dismiss(toastId);
      },
    };

    const toastId = toast.loading('', {
      description: description(countdown),
      duration: milliseconds,
      action: showCancel ? cancelAction : undefined,
    });

    const countdownInterval = setInterval(() => {
      countdown--;
      if (countdown > 0 && !isCancelled) {
        toast.loading('', {
          id: toastId,
          description: description(countdown),
          duration: milliseconds,
          action: showCancel ? cancelAction : undefined,
        });
      } else {
        clearInterval(countdownInterval);
      }
    }, 1000);

    setTimeout(() => {
      clearInterval(countdownInterval);
      if (!isCancelled) {
        toast.dismiss(toastId);
        redirectFn();
      }
    }, milliseconds);
  };

  // _________________________ Уведомления копирования _________________________
  const copySuccess = () => {
    toast.success('Скопировано', {
      description: 'Текст скопирован в буфер обмена',
      icon: <Copy className="h-4 w-4" />,
      duration: 2000,
    });
  };

  const deleteConfirm = (onConfirm: () => void, itemName = 'элемент') => {
    toast(`Удалить ${itemName}?`, {
      description: 'Это действие нельзя будет отменить',
      icon: <Trash2 className="h-4 w-4" />,
      action: {
        label: 'Удалить',
        onClick: () => {
          onConfirm();
          toast.success(`${itemName} удален`, {
            icon: <CheckCircle className="h-4 w-4" />,
          });
        },
      },
      cancel: {
        label: 'Отмена',
        onClick: () => {},
      },
      duration: 10000,
    });
  };

  const downloadStart = (fileName?: string) => {
    return toast.loading(`Загрузка ${fileName || 'файла'}...`, {
      icon: <Download className="h-4 w-4" />,
    });
  };

  const downloadComplete = (toastId: string | number, fileName?: string) => {
    toast.success(`${fileName || 'Файл'} загружен`, {
      id: toastId,
      icon: <CheckCircle className="h-4 w-4" />,
    });
  };

  const downloadError = (toastId: string | number, fileName?: string) => {
    toast.error(`Ошибка загрузки ${fileName || 'файла'}`, {
      id: toastId,
      icon: <XCircle className="h-4 w-4" />,
      action: {
        label: 'Повторить',
        onClick: () => {
          const newToastId = downloadStart(fileName);
          // Здесь была бы логика повторной загрузки
          setTimeout(() => downloadComplete(newToastId, fileName), 2000);
        },
      },
    });
  };

  const uploadStart = (fileName?: string) => {
    return toast.loading(`Загрузка ${fileName || 'файла'}...`, {
      icon: <Upload className="h-4 w-4" />,
    });
  };

  const uploadComplete = (toastId: string | number, fileName?: string) => {
    toast.success(`${fileName || 'Файл'} загружен`, {
      id: toastId,
      icon: <CheckCircle className="h-4 w-4" />,
    });
  };

  const uploadError = (toastId: string | number, fileName?: string) => {
    toast.error(`Ошибка загрузки ${fileName || 'файла'}`, {
      id: toastId,
      icon: <XCircle className="h-4 w-4" />,
    });
  };

  // Уведомления для аутентификации
  const loginSuccess = (userName?: string) => {
    toast.success('Добро пожаловать!', {
      description: userName ? `Привет, ${userName}!` : 'Вы успешно вошли в систему',
      icon: <User className="h-4 w-4" />,
    });
  };

  const loginError = () => {
    toast.error('Ошибка входа', {
      description: 'Неверный email или пароль',
      icon: <XCircle className="h-4 w-4" />,
    });
  };

  const logoutSuccess = () => {
    toast.success('Выход выполнен', {
      description: 'До свидания!',
      icon: <User className="h-4 w-4" />,
    });
  };

  const registrationSuccess = () => {
    toast.success('Регистрация завершена', {
      description: 'Проверьте email для подтверждения аккаунта',
      icon: <Mail className="h-4 w-4" />,
      duration: 6000,
    });
  };

  // Уведомления для форм
  const formValidationError = (errors: string[]) => {
    toast.error('Проверьте заполнение формы', {
      description: errors.join(', '),
      icon: <AlertTriangle className="h-4 w-4" />,
      duration: 6000,
    });
  };

  const formSubmitSuccess = () => {
    toast.success('Форма отправлена', {
      description: 'Мы свяжемся с вами в ближайшее время',
      icon: <Mail className="h-4 w-4" />,
    });
  };

  // Уведомления для настроек
  const settingsUpdated = () => {
    toast.success('Настройки обновлены', {
      description: 'Изменения вступят в силу немедленно',
      icon: <Settings className="h-4 w-4" />,
    });
  };

  const passwordChanged = () => {
    toast.success('Пароль изменен', {
      description: 'Ваш пароль успешно обновлен',
      icon: <CheckCircle className="h-4 w-4" />,
    });
  };

  // Социальные уведомления
  const likeAdded = () => {
    toast('Добавлено в избранное', {
      icon: <Heart className="h-4 w-4 text-red-500" />,
      duration: 2000,
    });
  };

  const ratingAdded = (rating: number) => {
    toast(`Оценка: ${rating} звезд`, {
      icon: <Star className="h-4 w-4 text-yellow-500" />,
      duration: 2000,
    });
  };

  // Системные уведомления
  const connectionLost = () => {
    toast.error('Соединение потеряно', {
      description: 'Проверьте подключение к интернету',
      icon: <AlertTriangle className="h-4 w-4" />,
      duration: Number.POSITIVE_INFINITY,
      action: {
        label: 'Повторить',
        onClick: () => window.location.reload(),
      },
    });
  };

  const connectionRestored = () => {
    toast.success('Соединение восстановлено', {
      icon: <CheckCircle className="h-4 w-4" />,
    });
  };

  const newNotification = (count = 1) => {
    toast(`${count} новых уведомлений`, {
      icon: <Bell className="h-4 w-4" />,
      action: {
        label: 'Посмотреть',
        onClick: () => {
          // Здесь была бы навигация к уведомлениям
          toast.success('Переход к уведомлениям');
        },
      },
    });
  };

  // Промис уведомления
  const promiseNotification = <T,>(
    promise: Promise<T>,
    messages: {
      loading: string;
      success: string | ((data: T) => string);
      error: string | ((error: any) => string);
    }
  ) => {
    return toast.promise(promise, {
      loading: messages.loading,
      success: messages.success,
      error: messages.error,
    });
  };

  // Кастомное уведомление с компонентом
  const customNotification = (
    title: string,
    description: string,
    icon: React.ReactNode,
    actions?: {
      primary?: { label: string; onClick: () => void };
      secondary?: { label: string; onClick: () => void };
    }
  ) => {
    toast.custom((t) => (
      <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-4 flex items-start gap-3 min-w-[300px]">
        <div className="flex-shrink-0 mt-0.5">{icon}</div>
        <div className="flex-1">
          <div className="font-medium text-gray-900">{title}</div>
          <div className="text-sm text-gray-500 mt-1">{description}</div>
          {actions && (
            <div className="flex gap-2 mt-3">
              {actions.primary && (
                <button
                  onClick={() => {
                    actions.primary!.onClick();
                    toast.dismiss(t);
                  }}
                  className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
                >
                  {actions.primary.label}
                </button>
              )}
              {actions.secondary && (
                <button
                  onClick={() => {
                    actions.secondary!.onClick();
                    toast.dismiss(t);
                  }}
                  className="px-3 py-1 border border-gray-300 text-gray-700 text-sm rounded hover:bg-gray-50"
                >
                  {actions.secondary.label}
                </button>
              )}
            </div>
          )}
        </div>
        <button onClick={() => toast.dismiss(t)} className="flex-shrink-0 text-gray-400 hover:text-gray-600">
          <XCircle className="h-4 w-4" />
        </button>
      </div>
    ));
  };

  return {
    // Базовые
    success,
    error,
    warning,
    info,

    // Готовые для частых случаев
    saveSuccess,
    saveError,
    copySuccess,
    deleteConfirm,

    // Файлы
    downloadStart,
    downloadComplete,
    downloadError,
    uploadStart,
    uploadComplete,
    uploadError,

    // Аутентификация
    loginSuccess,
    loginError,
    logoutSuccess,
    registrationSuccess,

    // Формы
    formValidationError,
    formSubmitSuccess,

    // Настройки
    settingsUpdated,
    passwordChanged,

    // Социальные
    likeAdded,
    ratingAdded,

    // Системные
    connectionLost,
    connectionRestored,
    newNotification,

    // Утилиты
    promiseNotification,
    customNotification,

    // Редирект
    redirect,
    redirectTimer,
  };
};
