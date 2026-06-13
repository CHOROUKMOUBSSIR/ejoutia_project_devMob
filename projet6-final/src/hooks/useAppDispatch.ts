// src/hooks/useAppDispatch.ts
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../store';

// useDispatch typé — à utiliser à la place de useDispatch partout dans l'app
export const useAppDispatch = () => useDispatch<AppDispatch>();
