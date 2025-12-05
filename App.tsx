import { TextInput,StyleSheet,View, Text, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import BouncyCheckbox from 'react-native-bouncy-checkbox'

//Form validation
import * as Yup from 'yup'
import { Formik } from 'formik'
import { SafeAreaView } from 'react-native-safe-area-context'

const PasswordSchema = Yup.object().shape({
  passWordLength: Yup.number()
                     .min(8, 'Password must be at least 8 characters' )
                     .max(20, 'Password must be less than 20 characters')
                     .required('Password is required'),
})

const App = () => {
  const [Password, setPassword] = React.useState('')
  const [isPasswordGenerate, setIsPasswordGenerated] = React.useState(false)
  const [lowerCase, setLowerCase] = React.useState(true)
  const [upperCase, setUpperCase] = React.useState(false)
 const [numbers, setNumbers] = React.useState(false)
 const [symbols, setSymbols] = React.useState(false)

 const genratePassword=(passWordLength:number)=>{
    let charatersList = ''
    const upperCaseCharaters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    const lowerCaseCharaters = 'abcdefghijklmnopqrstuvwxyz'
    const numberCharaters = '0123456789'
    const symbolsCharaters = '!@#$%^&*()'

    if(upperCase){
      charatersList+=upperCaseCharaters
    }
    if(lowerCase){
      charatersList+=lowerCaseCharaters
    }
    if(numbers){
      charatersList+=numberCharaters
    }
    if(symbols){
      charatersList+=symbolsCharaters   
    }

    const PasswordResult = createPassword(charatersList, passWordLength)

    setPassword(PasswordResult)
    setIsPasswordGenerated(true)
 }

 const createPassword=( charaters:string, passwordLength:number)=>{
   let result = ''
   for (let i = 0; i < passwordLength; i++) { 
       const charaterIndex= Math.round(Math.random()*charaters.length)
       result+=charaters.charAt(charaterIndex)
    
   }
   console.log("result");
   return result
 }

 const resetPassword =()=>{
   setPassword('')
   setIsPasswordGenerated(false)
   setLowerCase(true)
   setUpperCase(false)
   setNumbers(false)
   setSymbols(false) 
 }


  return (
    <ScrollView keyboardShouldPersistTaps="handled" style={styles.container} >
      <SafeAreaView style={styles.appContainer}>
        <View style={styles.formContainer}>
          <Text style={styles.title}>Password Generator</Text>
          <Formik
       initialValues={{ passWordLength:''}}
       validationSchema={PasswordSchema}
      onSubmit={values=>{
        genratePassword(+values.passWordLength)
      }}
     >
       {({
         values,
         errors,
         touched,
         isValid,
         handleChange,
         handleSubmit,
         handleReset,
         /* and other goodies */
       }) => (
        <>
        <View style={styles.inputWrapper}>
          <View style={styles.inputColumn}>
            <Text style={styles.heading}>Password Length</Text>
            {touched.passWordLength && errors.passWordLength && (
              <Text style={styles.errorText}>{errors.passWordLength}</Text>
            )}
            </View> 
            <TextInput
                style={styles.inputStyle}
                value={values.passWordLength}
                onChangeText={handleChange('passWordLength')}
                placeholder='Ex. 16'
                keyboardType='numeric'
            />
        </View> 
        <View style={styles.inputWrapper}>
          <Text style={styles.heading}  > Include lowercase letters</Text>
          <BouncyCheckbox
            disableBuiltInState
            isChecked={lowerCase}
            onPress={()=>{setLowerCase(!lowerCase)}}
            fillColor="#29AB87"
          />
          </View> 
        <View style={styles.inputWrapper}>
          <Text style={styles.heading}  > Include uppercase letters</Text>
          <BouncyCheckbox
            disableBuiltInState
            isChecked={upperCase}
            onPress={()=>{setUpperCase(!upperCase)}}
            fillColor="#29AB87"
          />
          </View> 
          <View style={styles.inputWrapper}>
          <Text style={styles.heading}  > Include Number</Text>
          <BouncyCheckbox
            disableBuiltInState
            isChecked={numbers}
            onPress={()=>{setNumbers(!numbers)}}
            fillColor="#29AB87"
          />
          </View> 
          <View style={styles.inputWrapper}>
          <Text style={styles.heading}  > Include Symbols</Text>
          <BouncyCheckbox
            disableBuiltInState
            isChecked={symbols}
            onPress={()=>{setSymbols(!symbols)}}
            fillColor="#29AB87"
          />
          </View>  

        <View style={styles.formActions}>
         
          <TouchableOpacity
            disabled={!isValid}
            style={styles.primaryBtn}
            onPress={handleSubmit}
          >
            <Text style={styles.primaryBtnTxt}>Generate Password</Text>
            </TouchableOpacity>
        
          
          <TouchableOpacity
            style={styles.secondaryBtn}
            onPress={()=>{
              handleReset();
              resetPassword()
            } 
            }
          >
            <Text style={styles.secondaryBtnTxt}>Reset</Text>
            </TouchableOpacity>
          
        </View>
        
        </>
       )}
          </Formik>
        </View>
        {isPasswordGenerate?(
          <View style={[styles.card, styles.cardElevated]}>
            <Text style={styles.subTitle}>Result:</Text>
            <Text style={styles.description}>Long press to copy</Text>
            <Text selectable  style={styles.generatedPassword}>{Password}</Text>
            
          </View>
        ):null }
      </ SafeAreaView>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: '#9b8888ff',
  },

  appContainer: {
    flex: 1,
    
  },
  formContainer: {
    margin: 8,
    padding: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: '600',
    marginBottom: 15,
  },
  subTitle: {
    fontSize: 26,
    fontWeight: '600',
    marginBottom: 2,
  },
  description: {
    color: '#758283',
    marginBottom: 8,
  },
  heading: {
    fontSize: 15,
  },
  inputWrapper: {
    marginBottom: 15,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  inputColumn: {
    flexDirection: 'column',
  },
  inputStyle: {
    padding: 8,
    width: '30%',
    borderWidth: 1,
    borderRadius: 4,
    borderColor: '#16213e',
  },
  errorText: {
    fontSize: 12,
    color: '#ff0d10',
  },
  formActions: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  primaryBtn: {
    width: 120,
    padding: 10,
    borderRadius: 8,
    marginHorizontal: 8,
    backgroundColor: '#5DA3FA',
  },
  primaryBtnTxt: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '700',
  },
  secondaryBtn: {
    width: 120,
    padding: 10,
    borderRadius: 8,
    marginHorizontal: 8,
    backgroundColor: '#CAD5E2',
  },
  secondaryBtnTxt: {
    textAlign: 'center',
  },
  card: {
    padding: 12,
    borderRadius: 6,
    marginHorizontal: 12,
  },
  cardElevated: {
    backgroundColor: '#ffffff',
    elevation: 1,
    shadowOffset: {
      width: 1,
      height: 1,
    },
    shadowColor: '#333',
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  generatedPassword: {
    fontSize: 22,
    textAlign: 'center',
    marginBottom: 12,
    color:'#000'
  },
});

export default App