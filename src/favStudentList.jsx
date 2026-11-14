import { Link } from 'react-router-dom'
import { useContext, useState,useEffect } from "react";
import { StudentContext } from '../context/studentContext'
import { formatDate } from '../helper/dateFormat';

function StudentFavList() {
    const {students, setStudents} = useContext(StudentContext);
    const studentData= students .filter(item => item.is_favorites);
    console.log(studentData)
  return (
    <>
    <div className="stu-container">
        <div className="header w-3/4">
            <div>
                <h1>Student Registration</h1>
                <p className="list">Favorite Student List</p>
            </div>
            
            <div className="button add_new">
                <Link to='/' className="btn" id="back_btn" ><span>Back</span></Link> 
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
                        </tr>
                    </thead>
                    <tbody >
                        {studentData.length > 0 ? 
                            studentData.map( (item,index) => (
                                <tr key={index}>
                                    <td>{index+1}</td>
                                    <td>{item?.fname || '-'}</td>
                                    <td>{item?.lname || '-'}</td>
                                    <td>{item?.dob ? formatDate(item?.dob) : '-'}</td>
                                    <td>{item?.gender || '-'}</td>
                                    <td>{item?.contact_number || '-'}</td>
                                    <td>{item?.email || '-'}</td>
                                    <td>{item?.address || '-'}</td>
                                </tr>)
                            )
                         : 
                        (<tr><td colSpan={10}><p className='md:text-center'>No records found</p></td></tr>)}
                    </tbody>
                </table>
            </div>
        </section>

    </div>
    
    </>
  )
}

export default StudentFavList
