import { View, type ViewProps, type ViewStyle } from 'react-native'

type Props = ViewProps & {
    gap?: number
}

export function DryRow({style, gap, ... rest}: Props){
    return (
        <View style={[rowStyle, style, gap ? {gap: gap}: undefined]} {...rest}/>
    )
}

const rowStyle ={
    flex:0,
    flexWrap: 'wrap',
    flexDirection: 'row',
    alignItems: 'center',
} satisfies ViewStyle