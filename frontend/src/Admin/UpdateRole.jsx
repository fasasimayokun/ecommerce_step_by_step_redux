import { useEffect, useState } from 'react';
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import PageTitle from '../components/PageTitle'
import '../styles/AdminStyles/UpdateRole.css'
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getSingleUser, removeErrors, removeSuccess, updateUserRole } from '../features/admin/adminSlice';
import { toast } from 'react-toastify';

function UpdateRole() {
  const { userId } = useParams();
  const { user, success, loading, error} = useSelector(state=>state.admin);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updateUserRole({userId, role}))
  }

  useEffect(() => {
    dispatch(getSingleUser(userId));
  }, [dispatch]);

  useEffect(() => {
    if(user) {
      setName(user.name || '');
      setEmail(user.email || '');
      setRole(user.role || '');
    }
  }, [user]);

  useEffect(() => {
    if(success) {
      toast.success("User Role Updatd Successfully", {position: 'top-center', autoClose: 3000});
      dispatch(removeSuccess());
      navigate('/admin/users');
    }
    if(error) {
      toast.error(error, {position: 'top-center', autoClose: 3000});
      dispatch(removeErrors());
    }
  }, [dispatch, error, success]);

  return (
    <>
      <Navbar />
      <PageTitle title='Update User Role' />

      <div className="page-wrapper">
        <div className="update-user-role-container">
          <h1>Update User Role</h1>
          <form className="update-user-role-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id='name'
                name='name'
                value={name}
                onChange={(e) => setName(e.target.value)}
                readOnly
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id='email'
                name='email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                readOnly
              />
            </div>
            <div className="form-group">
              <label htmlFor="role">Role</label>
              <select
                id='role'
                name='role'
                value={role}
                onChange={(e) => setRole(e.target.value)}
                required
              >
                <option value="">Choose a Role</option>
                <option value="user">User</option>                
                <option value="admin">Admin</option>                
              </select>
            </div>
            <button className="btn btn-primary">{loading ? "Updating...": "Update Role"}</button>
          </form>
        </div>
      </div>

      <Footer />
    </>
  )
}

export default UpdateRole