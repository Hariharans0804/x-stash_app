import { API_HOST } from '@env';

// export const createAccountAPI = async (accountData) => {
//     try {
//         console.log('Sending account data:', accountData);
//         const response = await fetch(`${API_HOST}/auth/signup`, {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json',
//             },
//             body: JSON.stringify(accountData),
//         });
//         if (!response.ok) {
//             throw new Error('Network response was not ok');
//         }
//         return await response.json();
//     } catch (error) {
//         console.error('Error creating account:', error);
//         throw error;
//     }
// };      


export const createAccountAPI = async (accountData) => {
    try {
        const response = await fetch(`${API_HOST}/auth/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(accountData),
        });

        const text = await response.text();
        console.log('Server response status:', response.status);
        console.log('Server response body:', text);

        if (!response.ok) {
            throw new Error(`Server responded with status ${response.status}`);
        }

        return JSON.parse(text);
    } catch (error) {
        console.error('Error creating account:', error);
        throw error;
    }
};
