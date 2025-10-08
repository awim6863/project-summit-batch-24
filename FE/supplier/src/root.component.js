import "regenerator-runtime/runtime";
import './index.css';
import { useEffect } from "react";
import { loadConfig } from './api/axiosInstance';
import SupplierDashboard from './components/SupplierDashboard';

export default function Root(props) {
  useEffect(()=> {
      loadConfig();
    }, []);
  return (
    <>
      <SupplierDashboard/>
    </>
  );
}
