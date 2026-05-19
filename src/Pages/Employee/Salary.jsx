import React,{useState,useEffect} from 'react'
import HeaderDashboard from '../../Components/Dashboard/HeaderDashboard'
import Sidebar from "../../Components/Dashboard/EmployeeSidebar";
import { useUserContext } from "../../hooks/HeadertextContext";

export default function Attendance() {
  const {headerText,setHeaderText} = useUserContext()
  useEffect(()=>{
    setHeaderText("Salary")
  })
  return (
    <div className="flex justify-center items-center h-[80vh]">
          <h1 className="text-2xl font-semibold">
            Salary Page Will Be Available Soon 
          </h1>
    </div>
  )
}