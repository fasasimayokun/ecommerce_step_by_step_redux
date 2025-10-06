import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import PageTitle from '../components/PageTitle';
import '../styles/AdminStyles/UpdateProduct.css';
import { useEffect, useState } from 'react';
import { removeErrors, removeSuccess, updateProduct } from '../features/admin/adminSlice';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { getProductDetails } from '../features/products/productSlice';
import { toast } from 'react-toastify';

function UpdateProduct() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [stock, setStock] = useState('');
  const [image, setImage] = useState([]);
  const [oldImage, setOldImage] = useState([]);
  const [imagePreview, setImagePreview] = useState([]);

  const { product } = useSelector(state=>state.product);
  const { success, error, loading } = useSelector(state=>state.admin);
  const dispatch = useDispatch();
  const navigate = useNavigate()
  const { updateId } = useParams();

  const categories = ['mobile','fruits','laptop','shirt','shoes','pants','glass','watch',
    'cookies','pomegranate','socks','bag','mouse','headphone','bucket','bangle','ring',
    'icd','jacket','tops','phone','tv'];

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);

    setImage([]);
    setImagePreview([]);

    files.forEach((file) => {
      const reader = new FileReader()
      reader.onload = () => {
        if(reader.readyState===2){
          setImagePreview((old)=>[...old,reader.result]);
          setImage((old)=>[...old,reader.result]);
        }
      }
      reader.readAsDataURL(file);
    });
  };

  const updateProductSubmit = (e) => {
    e.preventDefault();
    const myForm = new FormData();
    myForm.set('name', name);
    myForm.set('price', price);
    myForm.set('description', description);
    myForm.set('category', category);
    myForm.set('stock', stock);

    image.forEach((img) => {
      myForm.append('image', img);
    });

    dispatch(updateProduct({id:updateId, formData:myForm}));
  };

  useEffect(() => {
    dispatch(getProductDetails(updateId));
  }, [dispatch, updateId]);

  useEffect(() => {
    if(product) {
      setName(product.name);
      setPrice(product.price);
      setDescription(product.description);
      setCategory(product.category);
      setStock(product.stock);
      setOldImage(product.image);
    }
  }, [product]);

  useEffect(() => {
    if(error) {
      toast.error(error, {position: 'top-center', autoClose: 3000});
      dispatch(removeErrors());
    }
    if(success) {
      toast.success('Product Updated Successfully', {position: 'top-center', autoClose: 3000});
      dispatch(removeSuccess());
      navigate('/admin/products');
    }
  }, [dispatch, error, success]);
  
  return (
    <>
      <Navbar />
      <PageTitle title='Update Product' />

      <div className="update-product-wrapper">
        <h1 className="update-product-title">Update Product</h1>
        <form onSubmit={updateProductSubmit} encType="multipart/form-data" className="update-product-form">
          <label htmlFor="name">Product Name</label>
          <input
            id='name'
            type="text"
            name='name'
            className='update-product-input'
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label htmlFor="price">Product Price</label>
          <input
            id='price'
            type="number"
            name='price'
            className='update-product-input'
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />

          <label htmlFor="description">Product Description</label>
          <textarea
            id='description'
            type="text"
            name='description'
            className='update-product-textarea'
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />

          <label htmlFor="category">Product Category</label>
          <select name='category' id="category" className='update-product-select'
            value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">Choose a Category</option>
            {categories.map((item, index) => (
              <option key={index} value={item}>{item}</option>
            ))}
          </select>

          <label htmlFor="stock">Product Stock</label>
          <input
            id='stock'
            type="number"
            name='stock'
            className='update-product-input'
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            required
          />

          <label htmlFor="image">Product Images</label>
          <div className="update-product-file-wrapper">
            <input
              type="file"
              accept='image/'
              name='image'
              className='update-product-file-input'
              onChange={handleImageChange}
              multiple
            />
          </div>

          <div className="update-product-preview-wrapper">
            {imagePreview.map((img,index) => (
              <img
                src={img}
                alt={`product preview ${index+1}`}
                className='update-product-preview-image'
                key={index}
              />
            ))}
          </div>

          <div className="update-product-old-images-wrapper">
            {oldImage.map((img,index) => (
              <img
                src={img.url}
                alt='old product preview'
                className='update-product-old-image'
                key={index}
              />
            ))}
          </div>

          <button className="update-product-submit-btn">{loading ? "Updating..." : "Update"}</button>
        </form>
      </div>

      <Footer />
    </>
  )
}

export default UpdateProduct