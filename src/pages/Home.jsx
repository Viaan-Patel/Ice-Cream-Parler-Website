function Home() {
    return(
        <div>
            <div className="row container">
                <div className="col-md-4">
                  <img alt="" style={{
                    objectFit: "cover", height: "400px"
                  }}
                  src="https://foodhub.scene7.com/is/image/woolworthsltdprod/1912-edible-choc-ice-cream-bowls?wid=1300&hei=1300&fmt=png-alpha&resMode=sharp2&qlt=100" className="img-fluid"/>
                </div>

                <div className="col-md-4">
                  <img alt="" style={{
                    objectFit: "cover", height: "400px"
                  }}
                  src="https://cdn.britannica.com/50/80550-050-5D392AC7/Scoops-kinds-ice-cream.jpg" className="img-fluid"/>
                </div>

                <div className="col-md-4">
                  <img alt="" style={{
                    objectFit: "cover", height: "400px"
                  }}
                  src="https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Ice_Cream_dessert_02.jpg/960px-Ice_Cream_dessert_02.jpg?utm_source=sco.wikipedia.org&utm_campaign=index&utm_content=thumbnail" className="img-fluid"/>
                </div>
            </div>

            <p className="my-3"><b><i>Traditional ice cream starts with a simple base of milk, cream, and sugar, often joined by egg yolks for a custard-style richness or stabilizers and emulsifiers to keep the texture smooth as air is churned in. Dairy-free and vegan versions swap in plant milks like oat, coconut, soy, or almond. Flavors range from timeless staples like vanilla, chocolate, and strawberry to mix-ins and twists like cookies and cream, salted caramel, coffee, matcha, or fresh fruit.</i></b></p>

        </div>
    )
}
export default Home