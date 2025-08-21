import Item from "./item.jsx";

function ListItem(){
    return(
        <div>
            <section className="pt-4">
                <div className="container px-lg-5">
                    <div className="row gx-lg-5">
                        <Item/>
                        <Item/>
                        <Item/>
                        <Item/>
                        <Item/>
                        <Item/>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default ListItem