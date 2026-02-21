export interface Usuario{
    id?:string; //cambiamos al momento de usar firebase
    name:string;
    email:string;
    phone:string;
    password:string;
    rol: 'ADMIN' | 'EMPLEADO';
}