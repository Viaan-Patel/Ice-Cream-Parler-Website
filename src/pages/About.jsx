function About() {
    return(
        <div className="container">
            {/* <div className="d-flex gap-4 justify-content-center align-items-center mt-5"> */}
            <div className="row justify-content-center align-items-center">
                <div className="col-md-6">
                  <h1>About US</h1>
                  <p className="">Peters Ice Cream started in 1907 when Fred Peters opened in Sydney, becoming a major Australian ice cream maker behind classics like Drumstick and Maxibon. Today it is owned by Froneri and makes most of its products in Mulgrave, Victoria, while carrying local history across Australia too—including a former factory in Klemzig, South Australia.</p>
                </div>
                <div className="col-md-6">
                    <img alt="" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQr4ApiA_f-dQmjvdBmpr0kl5EdPunDmsNCXXeX0UcV_Fb49ZN81zQlaBFO&s=10" className="img-fluid"/>
                </div>
            </div>
        </div>
    )
}
export default About