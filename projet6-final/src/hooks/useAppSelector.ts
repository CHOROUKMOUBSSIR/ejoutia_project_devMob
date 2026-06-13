// src/hooks/useAppSelector.ts
import { useSelector, TypedUseSelectorHook } from 'react-redux';
import { RootState } from '../store';

// useSelector typé — à utiliser à la place de useSelector partout dans l'app
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
