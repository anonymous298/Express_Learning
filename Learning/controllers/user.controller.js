// import {readFile} from 'fs/promises';

import { getUsersFromDB } from "../service/user.service.js";

export const getUsers = async (req, res) => {
    try {

        // const users = JSON.parse(await readFile(new URL('./MOCK_DATA.json', import.meta.url), 'utf-8'));

        // if(!users) {
        //     res.status(404).json({
        //         message: 'Users not found'
        //     });
        // }

        // res.status(200).json(users);

        const userData = getUsersFromDB();

        res.status(200).json({success: true, data: userData});

    } catch (error) {
        res.status(500);
    } 
}