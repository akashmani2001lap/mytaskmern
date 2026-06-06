import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const handleclick = () => {
    navigate("/assinmentone");
  };
  return (
    <>
      <section className="bg-black p-10 h-screen text-white">
        <div className="mb-5"> Assinments</div>
        <div>
          <button
            onClick={handleclick}
            className="bg-white text-black p-2 rounded "
          >
            Assinment 1
          </button>
        </div>
      </section>
    </>
  );
};

export default Home;
