import { Link } from 'react-router-dom'
import { useContext, useState,useEffect } from "react";
import { StudentContext } from '../context/studentContext'
import { formatDate } from '../helper/dateFormat';
import SuccessModal from "./model";
import { useSearchParams,useNavigate } from "react-router-dom";

function StudentList() {
    const {students, setStudents} = useContext(StudentContext);
    const [showSuccess, setShowSuccess] = useState(false);
    const [message,setMessage] = useState('');
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    useEffect(() => {
        if (searchParams.get("success") === "added") {
            setMessage('Student Added Successfully')
            setShowSuccess(true);
        }else if (searchParams.get("success") === "edited") {
            setMessage('Student Updated Successfully')
            setShowSuccess(true);
        }
        
    }, [searchParams]);
     function closeModal() {
        setShowSuccess(false);

        navigate("/");
    }
    const handleDelete = (id) =>{
        setStudents(
            students.filter((item,index) => index !== id)
        );        
        setMessage('Student deleted Successfully')
        setShowSuccess(true);
        
    }
    const handleFavorites = (id) => {
        setStudents(prev =>
            prev.map((item,index) =>
                index == id
                    ? { ...item, is_favorites: true }
                    : item
            )
        );
        setMessage('Student add to your favorite list');
        setShowSuccess(true);
    }
  return (
    <>
    <div className="stu-container">
        <div className="header w-3/4">
            <div>
                <h1>Student Registration</h1>
                <p className="list">Student List</p>
            </div>
            
            <div className='flex items-center justify-center'>
                <div className="button list">
                    <Link to='student/favorite' className="btn btn-add" id="add_new_btn" >
                    <svg xmlns="http://www.w3.org/2000/svg"width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                    
                    </Link> 
                </div>
                <div className="button list">
                    <Link to='student/add' className="btn btn-add" id="add_new_btn" ><span>Add Student</span></Link> 
                </div>
            </div>
        </div>

        
            <section className='flex items-center justify-center table-data'>
            <div className="w-full m-10 md:w-3/4 max-h-[450px]  overflow-auto">
                <table className="w-full min-w-[900px] border-collapse">
                    <thead className="sticky top-0 z-10 bg-[#1E3A8A] text-white">
                        <tr>
                            <th>S.no</th>
                            <th>First Name</th>
                            <th>Last Name</th>
                            <th>Date Of Birth</th>
                            <th>Gender</th>
                            <th>Contact Number</th>
                            <th>Email</th>
                            <th>Address</th>
                            <th className="text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody >
                        {students.length > 0 ? 
                            students.map( (item,index) => {
                                return (<tr key={index}>
                                    <td>{index+1}</td>
                                    <td>{item?.fname || '-'}</td>
                                    <td>{item?.lname || '-'}</td>
                                    <td>{item?.dob ? formatDate(item?.dob) : '-'}</td>
                                    <td>{item?.gender || '-'}</td>
                                    <td>{item?.contact_number || '-'}</td>
                                    <td>{item?.email || '-'}</td>
                                    <td>{item?.address || '-'}</td>
                                    <td>
                                        <div className="action">
                                            <Link className="action-btn action-btn-edit" to={`student/edit/${index}`}>
                                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"> <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /> <path d="M18.5 2.5a2.1 2.1 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /> </svg>
                                            </Link>   
                                            <button className="action-btn action-btn-delete" onClick={() => handleDelete(index)}>   
                                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18"  viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"> <path d="M3 6h18" /> <path d="M8 6V4h8v2" /> <path d="M19 6l-1 14H6L5 6" /> <path d="M10 11v6" /> <path d="M14 11v6" /> </svg>
                                            </button>
                                            {!item.is_favorites && <button className="action-btn action-btn-heart " onClick={() => handleFavorites(index)}>   
                                                <svg xmlns="http://www.w3.org/2000/svg"width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                                            </button>}
                                            
                                        </div>
                                    </td>
                                </tr>)
                            })
                         : 
                        (<tr><td colSpan={10}><p className='md:text-center'>No records found</p></td></tr>)}
                    </tbody>
                </table>
            </div>
        </section>
        <SuccessModal
            isOpen={showSuccess}
            message={message}
            buttonText="OK"
            onClose={closeModal}
        />
    </div>
    
    </>
  )
}

export default StudentList
