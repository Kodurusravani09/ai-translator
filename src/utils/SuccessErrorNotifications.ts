import { message } from 'antd';

export const showSuccessNotification = (content: string, duration = 3) => {
    message.success({
        content,
        duration,
        key: 'success',
    });
};

export const showErrorNotification = (content: string, duration = 3) => {
    message.error({
        content,
        duration,
        key: 'error',
    });
};
