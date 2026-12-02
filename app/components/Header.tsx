type HeaderParamas = {
    text: string;
    
};
function Header(props: HeaderParamas){
    return <h1>{props.text}</h1>
}
export default Header;