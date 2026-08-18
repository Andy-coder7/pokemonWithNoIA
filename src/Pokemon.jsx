function Pokemon({ url, name }) {
  const id = url.split('/').filter(Boolean).pop() 

  return (
    <div >
      <p>{id}</p>
      <p>{name}</p>
      <img
        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
      />
    </div>
  )
}

export default Pokemon 