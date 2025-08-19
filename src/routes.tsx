import { createBrowserRouter } from "react-router-dom";
import { Layout } from "./components/Layout";
import { TanstackFormPage } from "./pages/TanstackFormPage";
import { ReactHookFormPage } from "./pages/ReactHookFormPage";
import { HomePage } from "./pages/HomePage";
import { ReactHookFormComplexPage } from "./pages/ReactHookFormComplexPage";
import { FormikFormPage } from "./pages/FormikFormPage";

export const router = createBrowserRouter([
	{
		path: "/",
		element: <Layout />,
		children: [
			{
				index: true,
				element: <HomePage />,
			},
			{
				path: "tanstack-form",
				element: <TanstackFormPage />,
			},
			{
				path: "react-hook-form",
				element: <ReactHookFormPage />,
			},
			{
				path: "react-hook-form-complex",
				element: <ReactHookFormComplexPage />,
			},
			{
				path: "formik-form",
				element: <FormikFormPage />,
			},
		],
	},
]);
