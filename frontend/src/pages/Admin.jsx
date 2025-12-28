import axios from "axios";
import { useEffect, useState } from "react";
import DataTable from "react-data-table-component";

const Admin = () => {

    const [data, setData] = useState([]);
    useEffect(() =>{

        axios.get('http://localhost:4000/api/v1.0.0/orders').then(res => {
            setData(res.data);
        })
    }, []);

    const columns =[
        {
            name: 'Order ID',
            selector: row => row.id,
            sortable: true,
        },
        {
             name: 'Customer Name',
            selector: row => row.name,
            sortable: true,
        },
        {
             name: 'Mobile',
            selector: row => row.mobile,
            
        },
         {
             name: 'orderNote',
            selector: row => row.orderNote,
            
        }
    ];
    return (
        <div>
           <DataTable columns={columns} data={data}/>
        </div>
    );
};

export default Admin;