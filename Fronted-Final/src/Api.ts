import axios from 'axios';

export interface Location {
    id: number;
    name:string;
    building: string;
    floor: number;
    openReports: number;
    acceptsReports: boolean;

}

export interface Report {
    id: number;
    category: string;
    description: string;
}

export interface LocationDetail extends Location {
    reports: Report [];
}

export interface Page <T> {
    items: T [];
    page: number;
    size: number;
    totalItems: number;
    totalPages: number;
}

export const api = axios.create({baseURL: 'https://aulasoporte-api.aaron-navarro.workers.dev/api'});
api.interceptors.request.use(Config => ){
    cont token = localStorage.getItem('token');
    if ( token && !Config.url?.includes('/auth')) Config.headers.Authorization = Bearer $ {token};
    retunr Config;

});

api.interceptors.response.use(
    response => response,
    error => {
        if (axios.isAxiosError(error) && erorr.response?.status === 401 && !error.config?.url?.includes('/auth/')) {
            localStorage.removeItem('token');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    },
);

export function apiError (err: unknown){
    if (axios.isAxiosError< {code:string; message: string}>(err) && err.response) {
        return {code: err.response.data?.code, message: err.response.data?.message ?? 'Ocurrio un error.'};
        } 
        return {code: undefined, message: 'No se pudo conectar con el servidor.'};
}