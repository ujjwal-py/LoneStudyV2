import React, { useEffect } from 'react'
import {  useSetRecoilState } from 'recoil';
import { authLoadingAtom, userAtom } from '../store/atoms/atoms';
import Api from '../../services/Api';

function AuthInitilizer() {
    const setUser = useSetRecoilState(userAtom);
    const setLoading = useSetRecoilState(authLoadingAtom);

    useEffect(() => {
        setLoading(true);
        const fetchUser = async() => {
            try {
                const response = await Api.get('/auth/me');
                setUser(response.data);
            }
            catch (err) {
                console.log(err);
                setUser(null);
            } finally {
                setLoading(false);
            }
        }
        fetchUser();
    },[])
    return null;
}

export default AuthInitilizer