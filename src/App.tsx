import { Admin, Resource, Notification} from 'react-admin';
import  dataProvider  from './dataProvider';
import {Layout } from './Layout' 
import {orderList} from './pages/orders/orderList.tsx'
import { orderEdit } from './pages/orders/orderEdit.js';
import { customerEdit } from './pages/customer/customerEdit.js';
import { customerList } from './pages/customer/customerList.tsx';
import { createCustomer } from './pages/customer/createCustomer.tsx'
import { orderCreate } from './pages/orders/orderCreate.js';
import ArticleIcon from '@mui/icons-material/Article';
import PersonIcon from '@mui/icons-material/Person';
import  Dashboard   from './Home.tsx';
import authProvider from './authProvider.ts';  
import {ServiceCreate} from './components/service/ServiceCreate.tsx';
import {ServiceList} from './components/service/ServiceList.tsx';
import {ServiceEdit} from './components/service/ServiceEdit.tsx';
import PaymentReport from './Report/PaymentReport.tsx';
import AssessmentIcon from '@mui/icons-material/Assessment';
import LatestOrdersTable from './components/LatestData/LatestOrdersTable.tsx';
import OrdersReport from './Report/OrderReport.tsx';
import CustomerReport from './Report/CustomerReport.tsx'
import CarReport from './Report/CarReport.tsx'



export const App = () => (
    <Admin authProvider={authProvider} dataProvider={dataProvider} dashboard={Dashboard} layout={Layout}  >
 <Resource name="orders" list={orderList} edit={orderEdit} create={orderCreate} 
 icon={ArticleIcon}/>

      

  <Resource name="customers" list={customerList} edit={customerEdit} create={createCustomer} icon={PersonIcon}/>
  <Resource name="service" list={ServiceList} create={ServiceCreate} edit={ServiceEdit} />
   <Resource 
    name="latest"       // can be any name
    list={LatestOrdersTable}       // your table component
    icon={AssessmentIcon}     // optional icon for sidebar
  />
            <Resource 
    name="CustomerReport"       // can be any name
    list={CustomerReport}       // your table component
    icon={AssessmentIcon}     // optional icon for sidebar
  />

            <Resource 
    name="carReport"       // can be any name
    list={CarReport}       // your table component
    icon={AssessmentIcon}     // optional icon for sidebar
  />

       <Resource 
    name="orderReport"       // can be any name
    list={OrdersReport}       // your table component
    icon={AssessmentIcon}     // optional icon for sidebar
  />
         <Resource 
    name="paymentReport"       // can be any name
    list={PaymentReport}       // your table component
    icon={AssessmentIcon}     // optional icon for sidebar
  />
  <Notification/>
    </Admin>
);