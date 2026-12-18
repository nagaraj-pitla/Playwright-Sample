import {users} from './users';

export interface LoginCases {
    readonly title:string;
    readonly username:string;
    readonly password:string;
    readonly error:string;
}

export const invalidLogins:LoginCases[] = [
    { title: 'locked out user', username: users.lockedOut.username, password: users.lockedOut.password, error: 'Sorry, this user has been locked out.' },
    { title: 'wrong password',  username: users.wrongPassword.username, password: users.wrongPassword.password, error: 'Username and password do not match' },
    { title: 'empty username',  username: '', password: users.standard.password, error: 'Username is required' },
    { title: 'empty password',  username: users.standard.username, password: '', error: 'Password is required' },
];