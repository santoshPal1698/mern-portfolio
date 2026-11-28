import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { hideLoading,ReloadData, SetPortfolioData,showLoading} from "../redux/rootSlice";
import ToastService from "./toastService";
import axiosClient from "../Api/axiosClient";

const DataFetcher = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { portfolioData, reloadData } = useSelector((state) => state.root);
  const pathParts = location.pathname.split("/"); // ['', 'user', 'yogesh']
  const defaultRoute = pathParts[0] === "" && pathParts[1] === "";
  const name = pathParts[1] === "user" ? pathParts[2] : undefined;

  useEffect(() => {
    if (!portfolioData || reloadData) {
      if (name) {
        // alert(`data Fetching portfolio data for user: ${name}`);
        getAllPortFoliobyName(name);
      } else if (defaultRoute) {
        // alert("data Fetching default portfolio data");
        getAllPortFolio();
      }
    }
  }, [portfolioData, reloadData, name]);

  const getAllPortFolio = async () => {
    dispatch(showLoading());
    try {
      const { data } = await axiosClient.get(`get-portfolio`);
      dispatch(SetPortfolioData(data?.data || []));
      // ToastService.success(data.message);
      dispatch(ReloadData(false));
    } catch (error) {
      ToastService.error(
        error?.response?.data?.message || "Something went wrong",
      );
    } finally {
      dispatch(hideLoading());
    }
  };

  const getAllPortFoliobyName = async (name) => {
    dispatch(showLoading());
    try {
      const { data } = await axiosClient.get(`get-portfolio/${name}`);
      dispatch(SetPortfolioData(data?.data || []));
      dispatch(ReloadData(false));
      // ToastService.success(data.message);
    } catch (error) {
      const status = error?.response?.status;
      if (status == 429 || status == 404) {
        navigate("/429");
        // ToastService.error(
        //   error?.response?.data?.message || "Something went wrong"
        // );
      }
    } finally {
      dispatch(hideLoading());
    }
  };

  return null;
};

export default DataFetcher;
