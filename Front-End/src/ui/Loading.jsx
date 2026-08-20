import { ThreeDots } from "react-loader-spinner";

function Loading({ width, height }) {
    return (
        <ThreeDots
            height={height}
            width={width}
            radius={9}
            color="#6e8aff"
            ariaLabel="three-dots-loading"
            wrapperStyle={{ margin: '20px' , display:"flex" , justifyContent:"center"}}
            wrapperClass="custom-loader"
            visible={true}
        />
    )
}

export default Loading;