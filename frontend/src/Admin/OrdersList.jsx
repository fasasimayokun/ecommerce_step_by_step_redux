import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import PageTitle from '../components/PageTitle'
import '../styles/AdminStyles/OrdersList.css'
import { Delete, Edit } from '@mui/icons-material'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { clearMessage, deleteOrder, fetchAllOrders, removeErrors, removeSuccess } from '../features/admin/adminSlice'
import { toast } from 'react-toastify'
import Loader from '../components/Loader'

function OrdersList() {
  const {orders, loading, error, success, message} = useSelector(state=>state.admin);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchAllOrders());
  }, [dispatch]);

  if(!orders && orders.length === 0) {
    return(
      <div className="no-orders-container">
        <p>No orders Found</p>
      </div>
    )
  }

  const handleDelete = (orderId) => {
    const isConfirmed=window.confirm('Are you sure you want to delete this order?');
    if(isConfirmed){
      dispatch(deleteOrder(orderId)).then((action)=>{
        if(action.type === 'admin/deleteOrder/fulfilled'){
          toast.success(message, {position: 'top-center', autoClose: 3000});
          dispatch(removeSuccess());
          dispatch(clearMessage());
          dispatch(fetchAllOrders());
        }
      })
    }
  };

  useEffect(() => {
    if (error) {
      toast.error(error, {position: 'top-center', autoClose: 3000});
      dispatch(removeErrors());
    }
  }, [dispatch, error]);


  return (
    <>
      {loading? (<Loader />) : 
        (<>
          <Navbar />
          <PageTitle title='All Orders' />

          <div className="ordersList-container">
            <h1 className="ordersList-title">All Orders</h1>
            <div className="ordersList-table-container">
              <table className="ordersList-table">
                <thead>
                  <tr>
                    <th>Sl No</th>
                    <th>Order ID</th>
                    <th>Status</th>
                    <th>Total Price</th>
                    <th>Number of Items</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders && orders.map((order, index) => (
                    <tr key={order._id}>
                      <td>{index+1}</td>
                      <td>{order._id}</td>
                      <td className={`order-status ${order.orderStatus.toLowerCase()}`}>{order.orderStatus}</td>
                      <td>{order.totalPrice.toFixed(2)}/-</td>
                      <td>{order.orderItems.length}</td>
                      <td>
                        <Link to={`/admin/order/${order._id}`} className='action-icon edit-icon'><Edit /></Link>
                        <button
                          onClick={()=>handleDelete(order._id)}
                          className='action-btn delete-icon'
                          disabled={deleting[order._id]}
                        >
                          {deleting[order._id] ? <Loader /> : <Delete />}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <Footer />
        </>)
      }
    </>
  )
}

export default OrdersList