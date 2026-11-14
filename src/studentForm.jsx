import {useState,useEffect, useContext} from 'react'
import {Link} from 'react-router-dom';
import { StudentContext } from '../context/studentContext';
import { useNavigate } from "react-router-dom";

function StudentForm({id}) {
    const { students, setStudents } = useContext(StudentContext);
     var studentInitData = {
        fname: '',
        lname:'',
        dob:'',
        gender:'',
        contact_number:'',
        email:'',
        address:'',
        is_favorites: false 
    };
    

    var [formData, setFormData] = useState(studentInitData);
    var [errors, setErrors] = useState({});
    var [isSubmitting, setIsSubmitting] = useState(false);
    
    useEffect(()=>{
        if(!id) return;
        let studentData = students[id];
        // console.log('studentData: ', id )
         setFormData({
            fname: studentData?.fname || '',
            lname:studentData?.lname || '',
            dob:studentData?.dob || '',
            gender:studentData?.gender || '',
            contact_number:studentData?.contact_number || '',
            email:studentData?.email || '',
            address:studentData?.address || '',
            is_favorites: studentData?.is_favorites || false 
        });
        
    },[]);

    const navigate = useNavigate();
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        
        if (e.target.value || e.target.dataset.type == 'optional') {
            setErrors({ ...errors, [e.target.name]: '' });
        } else {
            let value = e.target.name.replaceAll("_", " ");
            setErrors({ ...errors, [e.target.name]: `${[value]} is required` });
        }
    };
    const validate = async () => {
        let tempErrors = {};
        if (!formData.fname) tempErrors.fname = 'First name is required.';
        if (!formData.dob) tempErrors.dob = 'Date of birth is required.';
        if (!formData.gender) tempErrors.gender = 'Gender is required.';
        if (!formData.contact_number) tempErrors.contact_number = 'Mobile number is required.';

        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        let isValid = await validate();
        if (!isValid) {
            return;
        }
        console.log('formData: ', formData)
        setIsSubmitting(true);
        if (id) {
            setStudents(prev =>
                prev.map((item,index) =>
                    index == id
                        ? { ...item, ...formData }
                        : item
                )
            );
            navigate("/?success=edited");
        } else {
            setStudents([...students, formData]);
            navigate("/?success=added");
        }

        setIsSubmitting(false);
    };
  return (
    <>
        <div className="w-3/4 form-section add_new">
            <form id="studentForm" onSubmit={handleSubmit} noValidate autoComplete='off'>   
                <div className="form"  >
                    <div className="form-group">
                        <label htmlFor="fname">First Name <span className="error-message"> *</span></label>
                        <div className="form-control">
                            <input type="text" name="fname" data-type='required' id="fname" value={formData.fname} placeholder="Enter First Name" onChange={handleChange}/>
                        </div>
                        <div className="error-message">
                            {errors.fname && <p id="fname_err">{errors.fname}</p>}
                        </div>
                    </div>
                    <div className="form-group">
                        <label htmlFor="lname">Last Name </label>
                        <div className="form-control">
                            <input type="text" name="lname" data-type='optional' id="lname" value={formData.lname} placeholder="Enter Last Name" onChange={handleChange}/>
                        </div>
                    </div>
                    <div className="form-group">
                        <label htmlFor="dob">Date Of Birth <span className="error-message"> *</span></label>
                        <div className="form-control">
                            <input type="date" name="dob" id="dob" data-type='required' value={formData.dob} onChange={handleChange}/>
                        </div>
                        <div className="error-message">
                            {errors.dob && <p id="dob_err">{errors.dob}</p>}
                        </div>
                    </div>
                    <div className="form-group">
                        <label htmlFor="gender">Gender <span className="error-message"> *</span></label>
                        <div className="form-control">
                            <select name="gender" id="gender"  onChange={handleChange} value={formData.gender} data-type='required'>
                                <option value="">Select Gender</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Transgender">Transgender</option>
                            </select>
                        </div>
                        <div className="error-message">
                            {errors.gender && <p id="gender_err">{errors.gender}</p>}
                        </div>
                    </div>
                    <div className="form-group">
                        <label htmlFor="contact_number">Contact Number <span className="error-message"> *</span></label>
                        <div className="form-control">
                            <input type="text" name="contact_number" data-type='required' id="contact_number" value={formData.contact_number} placeholder="Enter Contact Number" onChange={handleChange}/>
                        </div>
                        <div className="error-message">
                            {errors.contact_number && <p id="contact_number_err">{errors.contact_number}</p>}
                        </div>
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">Email </label>
                        <div className="form-control">
                            <input type="text" name="email" id="email" data-type='optional' placeholder="Enter Email Address" value={formData.email} onChange={handleChange}/>
                        </div>
                        <div className="error-message">
                            {errors.email && <p id="email_err">{errors.email}</p>}
                        </div>
                    </div>
                    <div className="form-group">
                        <label htmlFor="address">Address</label>
                        <div className="form-control">
                            <textarea name="address" id="address" data-type='required' placeholder="Enter Address" value={formData.address} onChange={handleChange}></textarea>
                        </div>
                        <div className="error-message">
                            {errors.address && <p id="address_err">{errors.address}</p>}
                        </div>
                    </div>
                </div>
                <div className="form-btn">
                    <button type="submit" className="btn btn-add"  id="submit">Submit</button>
                </div>
            </form>
        </div>
    </>
  )
}

export default StudentForm
