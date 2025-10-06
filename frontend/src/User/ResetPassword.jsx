import { useEffect, useState } from 'react';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import PageTitle from '../components/PageTitle';
import '../styles/UserStyles/Form.css'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { removeErrors, removeSuccess, resetPassword } from '../features/user/userSlice';
import { toast } from 'react-toastify';
import Loader from '../components/Loader';

function ResetPassword() {
  const {success, loading, error} = useSelector(state=>state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const { token } = useParams()

  const resetPasswordSubmit = (e) => {
    e.preventDefault();
    const data = {
      password,
      confirmPassword
    }

    dispatch(resetPassword({token, userData : data}));
  };

  useEffect(() => {
      if(error) {
        toast.error(error, {position: 'top-center', autoClose: 3000});
        dispatch(removeErrors())
      }
    }, [dispatch, error]);

  useEffect(() => {
      if(success) {
        toast.success('Password Reset Successful', {position: 'top-center', autoClose: 3000});
        dispatch(removeSuccess());
        navigate('/login');
      }
    }, [dispatch, success]);

  return (
    <>
      {loading ? (<Loader />) : 
      (<>
        <Navbar />
        <PageTitle title="Reset Password" />

        <div className='container form-container'>
          <div className="form-content">
            <form className='form' encType='multipart/form-data' onSubmit={resetPasswordSubmit}>
              <h2>Reset Password</h2>
              <div className="input-group">
                <input
                  type="password"
                  name='password'
                  value={password}
                  placeholder='Enter Your New Password'
                  onChange={(e)=>setPassword(e.target.value)}
                />
              </div>
              <div className="input-group">
                <input
                  type="password"
                  name='confirmPassword'
                  value={confirmPassword}
                  placeholder='Confirm Password'
                  onChange={(e)=>setConfirmPassword(e.target.value)}
                />
              </div>
              <button className="authBtn">Reset Password</button>
            </form>
          </div>
        </div>

        <Footer />
      </>)}
    </>
  )
}

export default ResetPassword