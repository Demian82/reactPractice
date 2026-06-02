function Product({name, price}) {
    return (
        <div>
            <ul>
                <li>상품명: {name} / {price}원</li>
            </ul>
        </div>
    );
}

export default Product;