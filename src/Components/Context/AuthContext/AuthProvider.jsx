import React from 'react';

import {AuthContext} from './AuthContext';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from '../../Firbase/firebase.init';

const AuthProvider = ({children}) => {

    const createUser = (email,password) =>{
        return createUserWithEmailAndPassword(auth,email,password)
    }

    const signInUser = (email,password) =>{

        return signInWithEmailAndPassword(auth,email,password)
    }

    const signOutUser = () =>{
        
        return signOut(auth)
    }

    const authInfo = {
      createUser,
      signInUser,
      signOutUser,
    };



    // const outInfo = {
    //     email: 'lalala@gmail.com'
    // }
    return (
       <AuthContext value={authInfo}>
        {children}
       </AuthContext>
    );
};

export default AuthProvider;