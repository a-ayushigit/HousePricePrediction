import {useState} from "react";

// import "./App.css";
import axios from "axios";
import {
  House,
  Loader2,
  IndianRupee,
  RotateCcw,
  Sparkles,
  CheckCircle2
} from "lucide-react";

const initialValues = {
  OverallQual: 7,
  GrLivArea: 1800,
  GarageCars: 2,
  TotalSF: 1000,
  YearBuilt: 2005,
  YearRemod:2009,
  ExterQual: "Gd",
  KitchenQual: "TA",
  OverallCond: 7,
  Neighborhood:"NAmes",
  TotalBathrooms:1,
  LotArea:20000,
  TotalHouseQuality:49,
  HouseAge:1,
  RemodAge:1



}

const qualityOptions = [
  { label: "Excellent", value: "Ex" },
  { label: "Good", value: "Gd" },
  { label: "Typical / Average", value: "TA" },
  { label: "Fair", value: "Fa" },
  { label: "Poor", value: "Po" },
];

const locationOptions = [
        {value: "Blmngtn", label:	"Bloomington Heights"},
        {value: "Blueste", label:	"Bluestem"},
       	{value: "BrDale", label:	"Briardale"},
       	{value: "BrkSide", label:	"Brookside"},
       	{value: "ClearCr", label:	"Clear Creek"},
       	{value: "CollgCr", label:	"College Creek"},
       	{value: "Crawfor", label:	"Crawford"},
       	{value: "Edwards", label:	"Edwards"},
       	{value: "Gilbert", label:	"Gilbert"},
       	{value: "IDOTRR", label:	"Iowa DOT and Rail Road"},
       	{value: "MeadowV", label:	"Meadow Village"},
       	{value: "Mitchel", label:	"Mitchell"},
       	{value: "NAmes", label:	"North Ames"},
       	{value: "NoRidge", label:	"Northridge"},
       	{value: "NPkVill", label:	"Northpark Villa"},
       	{value: "NridgHt", label:	"Northridge Heights"},
       	{value: "NWAmes", label:	"Northwest Ames"},
       	{value: "OldTown", label:	"Old Town"},
       	{value: "SWISU", label:	"South & West of Iowa State University"},
       	{value: "Sawyer", label:	"Sawyer"},
       	{value: "SawyerW", label:	"Sawyer West"},
       	{value: "Somerst", label:	"Somerset"},
       	{value: "StoneBr", label:	"Stone Brook"},
       	{value: "Timber", label:	"Timberland"},
       	{value: "Veenker", label:	"Veenker"},
]

function PredictionPage(){
  const [formData, setFormData] = useState(initialValues);
  const [prediction,setPrediction] = useState(null);
  const [loading,setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    console.log(e.target);
    const {name, value} = e.target;
    setFormData((prev)=> ({
        ...prev,
        [name]:value
    }))
  }

  const handleSubmit = async(e)=>{
    e.preventDefault();
    setLoading(true);
    setError("");
    setPrediction(null);
    const curYear = new Date().getFullYear();
    const payload = {
      OverallQuality:Number(formData.OverallQual),
      OverallCond:Number(formData.OverallCond),
      YearBuilt:Number(formData.YearBuilt),
      YearRemod:Number(formData.YearRemod),      
      TotalHouseQuality: Number(formData.OverallQual)*Number(formData.OverallCond),
      GrLivArea: Number(formData.GrLivArea),
      GarageCars: Number(formData.GarageCars),
      TotalSF: Number(formData.TotalSF),
      TotalBathrooms: Number(formData.TotalBathrooms),
      LotArea:Number(formData.LotArea),
      HouseAge:  Number(curYear) - Number(formData.YearBuilt),
      RemodAge:  Number(curYear) - Number(formData.YearRemod),
      ExterQual: formData.ExterQual,
      KitchenQual: formData.KitchenQual,
      Neighborhood:formData.Neighborhood

    };
    try{
     const res = await axios.post("http://127.0.0.1:8000/predict/", payload);
     const price = res.data['predicted price'];
     setPrediction(price);
    //  setPrediction(res.data.predicted)
    }
    catch(e){
        console.log(e);
        console.log("Status:", e.response?.status);
    console.log("Validation errors:", e.response?.data?.detail);
    }
  }

  const handleReset=()=>{
    setFormData(initialValues);
    setPrediction(null);
    setError("");
  }



  const renderNumberInput = (name, label, min, max, step = 1) => (

  <div className="flex flex-col gap-2">

    <label
      htmlFor={name}
      className="text-sm font-semibold text-slate-600"
    >
      {label}
    </label>

    <input
      id={name}
      type="number"
      name={name}
      value={formData[name]}
      onChange={handleChange}
      min={min}
      max={max}
      step={step}
      required
      className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
    />

  </div>

);

const renderSelect = (name, label, options) => (

  <div className="flex flex-col gap-2">

    <label
      htmlFor={name}
      className="text-sm font-semibold text-slate-600"
    >
      {label}
    </label>

    <select
      id={name}
      name={name}
      value={formData[name]}
      onChange={handleChange}
      required
      className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
    >

      {options.map((option) => (

        <option
          key={option.value}
          value={option.value}
        >
          {option.label}
        </option>

      ))}

    </select>

  </div>

);
    return (
        <> <div className="min-h-screen bg-slate-50 text-slate-800">

      {/* Navbar */}

      <nav className="flex h-18.75 items-center justify-between bg-[#101d35] px-6 text-white md:px-[8%]">

        <div className="flex items-center gap-3 text-2xl font-bold">

          <House size={26} />

          <span>
            Estate<span className="text-emerald-400">IQ</span>
          </span>

        </div>

        <span className="hidden text-sm text-slate-300 sm:block">
          AI Powered Valuation
        </span>

      </nav>


      <main className="mx-auto max-w-6xl px-5 py-12 md:py-14">


        {/* Hero section */}

        <section className="mb-10">

          <p className="mb-4 text-xs font-bold tracking-[2px] text-emerald-700">
            AMES HOUSING • PRICE ESTIMATOR
          </p>

          <h1 className="mb-4 text-3xl font-bold tracking-tight text-[#14213b] md:text-5xl">
            Discover what your house is worth.
          </h1>

          <p className="max-w-2xl text-sm leading-7 text-slate-500 md:text-base">
            Enter your property's characteristics and let our
            machine learning model estimate its market label.
          </p>

        </section>


        {/* Main content grid */}

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.7fr_1fr]">


          {/* Prediction form */}

          <section className="rounded-2xl bg-white p-6 shadow-sm md:p-8">

            <div className="mb-8 flex items-center justify-between">

              <div>

                <h2 className="text-xl font-bold text-slate-800">
                  Property Details
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  Enter the details of your house below.
                </p>

              </div>

              <House size={30} className="text-emerald-600" />

            </div>


            <form onSubmit={handleSubmit}>


              {/* General Information */}

              <h3 className="mb-4 mt-7 text-sm font-bold text-slate-700">
                General Information
              </h3>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

               {renderSelect(
  "OverallQual",
  "Overall Quality (1–10)",
  Array.from({ length: 10 }, (_, i) => ({
    value: `${i + 1}`,
    label: `${i + 1}`,
  }))
)}

                {renderNumberInput(
                  "YearBuilt",
                  "Year Built",
                  1800,
                  2010
                )}
                {renderNumberInput(
                  "YearRemod",
                  "Year Renovated",
                  1800,
                  2010
                )}

              </div>
              {/*Neighborhood*/}

              <h3 className="mb-4 mt-8 text-sm font-bold text-slate-700">Neighborhood</h3>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {renderSelect("Neighborhood", "Location", locationOptions)}
              </div>

              {/* Area and Garage */}

              <h3 className="mb-4 mt-8 text-sm font-bold text-slate-700">
                Area & Garage
              </h3>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                {renderNumberInput(
                  "GrLivArea",
                  "Living Area (sq ft)",
                  1,
                  10000
                )}

                {/* {renderNumberInput(
                  "TotalBsmtSF",
                  "Basement Area (sq ft)",
                  0,
                  10000
                )} */}

                {renderSelect(
                  "GarageCars",
                  "Garage Capacity",
                  Array.from({ length: 6 }, (_, i) => ({
                   value: `${i}`,
                    label: `${i} Cars`,
                  }))
                )}

              </div>


              {/* Quality details */}

              <h3 className="mb-4 mt-8 text-sm font-bold text-slate-700">
                Quality Details
              </h3>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                {renderSelect(
                  "ExterQual",
                  "Exterior Quality",
                  qualityOptions
                )}

                {renderSelect(
                  "KitchenQual",
                  "Kitchen Quality",
                  qualityOptions
                )}

              </div>


              {/* Error message */}

              {error && (

                <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">

                  {error}

                </div>

              )}


              {/* Buttons */}

              <div className="mt-9 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">

                <button
                  type="button"
                  onClick={handleReset}

                  className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                >

                  <RotateCcw size={16} />

                  Reset

                </button>


                <button
                  type="submit"
                  disabled={loading}

                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                >

                  {loading ? (

                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Predicting...
                    </>

                  ) : (

                    <>
                      Estimate House Price
                      <Sparkles size={18} />
                    </>

                  )}

                </button>

              </div>

            </form>

          </section>



          {/* Prediction result card */}

          <aside className="rounded-2xl bg-[#14213b] p-7 text-white shadow-sm lg:sticky lg:top-6">

            <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-400">

              <House size={30} />

            </div>


            <p className="mb-4 text-xs font-bold tracking-[1.5px] text-slate-400">
              YOUR ESTIMATED VALUE
            </p>


            {prediction !== null ? (

              <>

                <h2 className="mb-4 text-3xl text-white font-bold md:text-4xl  ">

                  ${Number(prediction).toLocaleString("en-US", {
                    maximumFractionDigits: 0,
                  })}

                </h2>

                <div className="mb-5 flex items-center gap-2 text-sm text-emerald-300">

                  <CheckCircle2 size={17} />

                  Prediction generated successfully

                </div>

                <p className="text-sm leading-7 text-slate-300">
                  Estimated property label based on the
                  characteristics you provided.
                </p>

              </>

            ) : (

              <>

                <h2 className="mb-4 text-4xl font-bold text-slate-500">
                  $ -- --
                </h2>

                <p className="text-sm leading-7 text-slate-300">
                  Your predicted house price will appear here
                  after you submit the property details.
                </p>

              </>

            )}


            <div className="my-8 h-px bg-slate-700"></div>


            <div>

              <h3 className="mb-3 text-sm font-bold text-emerald-400">
                About this estimate
              </h3>

              <p className="text-xs leading-7 text-slate-300">
                This prediction is generated using a machine
                learning model trained on the Ames Housing dataset.
                It is an estimate, not a professional appraisal.
              </p>

            </div>

          </aside>


        </div>


        {/* Footer */}

        <footer className="mt-12 text-center text-xs text-slate-400">

          Built with React, FastAPI & Machine Learning

        </footer>

      </main>

    </div>

  
</>
    )
}

export default PredictionPage;