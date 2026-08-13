
        /* START INPUT SCRIPT */
        /* Version 2.15: June 29, 2024.  Always check for the latest version at www.ureakinetics.org
        Edit list:
        2009.Mar.09  Added css stylesheets and amputation and output tables.
        2009.May.09  Added V2p input mode;  Added simulator to compute treatment standard Kt/V; Corrected an error in parsing SCHEDULE variable in IE 6.0.
        2009.May.10  Expanded integration interval in simulator portion for faster operation; added SAN_dialysis_stdKT/V.
        2009.May.11  Corrected error in comma-delimited spreadsheet output
        2009.Jun.18  Speed optimization and clarification.  Melded functions together, removed redundant calculations; Made the simulator loop run only when Kru is zero, put all of the write statements at the end; added patient identification to the alert traps; program now writes input data to comma-delimited (or semicolon-delimited) file and reason for trap; reduced simulator loops to 3 weeks of code;  clarified error in date input format:  it should be dd-mm-yyyy with the day input first.  Added trap so that lab calendar date or lab day of week must be one of the dialysis days.
        2009.Jun.19  Changed KTVDAUG since it was going to zero when CPOST was very low when subtracting 0.008xtd-60, to a simple log function; Added epsilon to CA minus G term to avoid going to zero with very high spKTV; Changed gmatch in 2-pool code when KTVEST very high.
        2009.Jun.08  Added QD exception to KoA range of 20-2000 for Kd mode
        2009.Jun.11  Added copyright and use information, as well as a disclaimer regarding use of this program.  Clarified that TACw and Peakw are whole body water concentrations multiplied by 0.93 (so that they can be compared to the plasma levels drawn pre- and post-dialysis).  Added several comments throughout the program code.
        2009.Jun.12  Added parseInt to TDD input to force this to be an integer, around line 439.
        2009.Jun.15  Added usage and browser info at end of input form.
        2009.Jun.15  Copied, transformed to KDIF file.  KDIF added to curr_row, WEEKLYDRL calculated.
        2009.Jul.02  Renamed vars in the simulation loop as D...   Corrected NrTimeSteps error in simulator loop.
        2009.Jul.03  Moved weight loss vars, QF def to variable input section C.  Moved S_SCHED up front so Section I.  Collected write statements to comma-delimited window and page-by-page window into 2 separate groupings.
        2009.Jul.04  Corrected IndexOf IE bug (retested Schedule inputs using a different approach).  Changed input date format to dd-Mon-yyyy.  Upgraded date, labday of week and schedule validation code.  Added variable integration interval to 2-pool labday integration section.
        2009.Jul.04  Added EXTRA1 and EXTRA2 as pass-through numeric vars.
        2009.Jul.05  Changed BUNUNITS input format to mg/dL or mmol/L; corrected DZERNAME, EXTRA1, EXTRA1 inputs to alphanumeric; added DZERNAME to report output.
        2009.Jul.07  Changed OUTPUTS var to alphanumeric delimiter between inputs and outputs in comma-delimited file.  Corrected error in outputting calculated Kru which the program was setting to zero.  Changed comma-delimited file and report outputs to report mmol/L outputs if BUNUNITS selected as mmol/L.
        2009.Jul.08  Fixed lb output to reflect lbs. and height output to reflect cm.
        2009.Jul.08  Chose NEWKRU to write to curr_row, changed UBUNCONC to UUNCONC throughout.  Added TIMETOPRE trap for interdialytic interval length;  Added urinary collection vars to inputs in report output when collected.
        2009.Jul.10  Corrected trap for interdialytic interval length for urine collection (UDUR).  Fixed error in calculating bigsteps.  Changed offset to length minus 1.  Removed CPOST[i] from single-pool code to avoid persistence and confusion with 2-pool values.  Added USTART 60 minute offset when the urine collection is started within 60 minutes after dialysis to account for the post-dialysis rebound effect.
        2009.Jul.12  Added amputation vars to output report.
        2009.Jul.26  Added hemodiafiltration inputs and calculations, removed 100% full Kru option
        2009.Jul.27  Corrected error in single-pool Kt/V;  added Kru
        2009.Jul.28  Added alternate day dialysis option; (qod).
        2009.Aug.01  Added semicolon-delimited input and output with European-style decimal commas.
        2009.Aug.02  Fixed bug in height variable in Euro-mode output; Allowed V-mode to run in tandem with HDF, after changing KDIF equations in 2-pool loop; changed progress alert n of cases to user input variable via input form.
        2009.Aug.03  Fixed bug in header row of Euro-mode to get semicolons in header. Extra 'noSA' header removed.  Semicolon added after extra2 var in rows.  Added version no. to all outputs.
        2009.Aug.04  Added OCM KT input mode.  Added MODE to outputs.  Added 2 more cols. for MODE input; Added KDIF to outputs.
        2009.Aug.05  Removed Kru from single-pool Kt/V (put it back the way it was prior to July 17th).
        2009.Aug.06  Added 996 mode;  Fixed delimited-output file problem (not showing inputs in delimited output file).
        2009.Aug.07  Added stdKt/S.  Changed error message when preweight < postweight to avoid locking up the program.
        2009.Aug.08  Fixed bug in Kc.  Program was fixing Kc and not resetting based on each row's Vepost.
        2009.Aug.09  Fixed bug in Euro input.  Fixed input screen for BUN when in mmol/L.  Fixed V-mode 2-pool iteration convergence to allow program to solve cases with URR>80.
        2009.Aug.14  Added title tags to new windows (does not work in Chrome or Safari in Windows due to bug); added link to Grapher
        2009.Aug.15  Fixed multiple PREWEIGHT issues;  now PREWEIGHT < POSTWEIGHT is reset to POSTWEIGHT plus 0.01 kg and kinetics are computed, but error message appears in results.
        2009.Aug.16  Correct errors in calculation of KDIF from KTOT.
        2009.Aug.16  Correct QD; define QDDIF and QDPREDIL to make QD work both in calculating KDIF and KTOT.
        2009.Aug.17  Corrected error at in vivo KoA equation.  (1 + 0.0549 * (QDDIF-500)/300)
        2009.Aug.24  Lowered minimum preweight and postweight and Qb.
        2009.Aug.29  Changed blood water coefficient from 0.894 to 0.86 to correspond to RBC water content of 72% instead of 80% with urea binding; increased in vivo KoA multiplier from 0.657 to 0.720 to compensate; Removed Kt/S terms (because of resulting uncompensated errors in K and V); added warning about Kdif not being valid in special mode with HDF.
        2009.Sep.07  Changed Michaels equation Qb to Qbw in Qb/Qd term outside of the exponent; in vivo KoA coefficient changed to 1.0 from 0.72
        2009.Sep.09  Changed all terms in Michaels equation Qbw and in vivo KoA coefficient changed to 0.574
        2009.Sep.20  Increased allowable urinary volume to 6000 mL to allow for 3-day collection period; changed linear approximation of TAC_BUN during the urine collection period to a true TAC.
        2009.Nov.12  Increased max weight from 200 to 240 kg.
        2010.Jan.13  Replaced Mellits-Cheek with Morgenstern for Vant.  Changes age cutoff from 14 to 19 to switch to Watson/Dubois from Morgenstern/Gehan. When using Morgenstern/Gehan, SAN-stdKt/V correction factor (population mean for older adolescents) is 17.5 instead of 20.
        2010.Jul.01  Reset high URR trap from ln(pre/post)>3.2 to ln(pre/post) > 3.0.
        2010.Jul.02  Reset URR trap to 2.65 for 998 mode.  Also, reset how convective clearance is added in 998 mode, defining variable QB998.  This prevents the diffusive clearance from being calculated as greater than the total clearance, and speeds iteration.  This was added in both the 2-pool iteration and the subsequent 1-pool iteration.
        2015.Dec.15  Changed the way that Kru was added to StdKt/V. Now it's added at 100% strength as per KDOQI 2015 recommendations.
        2016.May.27  Added once per week schedule;  KTOT2 equation hange and line 2331  <= NDAYS; added Casino EKRU to output;  removed K0A amplification with QD > 500.
        2016.Aug.29  Added 0.1 kg if PREWT < POSTWT to allow conversion with high KRU;  moved TACUDUR and TAC_BUNSUM vars from outside the calculate function to within the calculate function and zeroed them out at the beginning of the S1 section; Added error message for Casino volume input mode when estimated Kd < 0.85 * Qb, as results are not reliable with impossibly low Qb rates.
        2016.Sep.16  Fixed bug in euro mode operation with semi-colon separator; had forgotten to add the Casino EKRU output to the euro style output.
        2017.Jan.15  Version 2.05;  recalculated Tattersall KTVEQ after KTV1PA was recalculated in line 2670.
        2017.Jan.20  Version 2.06  Went back to 0.894 as the water coefficient, adjusted the KoA-urea vivo-vitro ratio to 0.537 from 0.574 to compensate; Changed max allowed Kd in 998 mode to 95% of Qb.
        2017.Oct.14  Version 2.07;  replaced the Ficheux HDF equations by the EUDIAL/Tattersall equations (NDT 2015);  Corrected error re adding predil replacement fluid to Qb when calculating KDIF.
        2017.Oct.17  Version 2.08;  fixed error in computation of single-pool Kt/V when urine data entered.
        2018.Feb.08  Version 2.09;  Unhid the "classical" stdKt/V calculation in the page-by-page output.
        2018.Sep.12  Version 2.10;  Added modeled PostBUN to row-by-row output for 996 mode.
        2019.Jan.07  Version 2.11;  Corrected error in URR output (line 3227) reporting for 996 mode.
        2019.Jun.04  Version 2.12;  Corrected postBUN alignment in row by row mode.
        2020.Jan.06  Version 2.13;  Increased maximum allowed UVOL in input screen from 6000 ml to 15000 ml and UDUR to 10000 to allow for multiday collections.
        2021.Sep.25  Version 2.14;  Increased latest LABDATE from 2020 to 2025.
        2024.Jun.29  Verion 2.15;  Set all variables to null at the beginning of each input row run to prevent carryover effects.

        Copyright notice and use restrictions:
        Copyright to the source code is owned by John T. Daugirdas, MD.  Permission is being granted to the American Journal of Kidney Disease and the National Kidney Foundation as well as Elsevier Publishing for publication of this source code in the American Journal of Kidney Diseases Journal.  The source code is being made available for public use under terms of the Creative Commons License 3.0 (Attribution-Noncommercial). You are free to use, share, copy, distribute, and adapt this work under the following conditions:  #You must attribute the work by citing its publication in the American Journal of Kidney Diseases in the 2009 article by Daugirdas, Depner, Greene, and Silisteanu.  You must not in any way suggest that the authors of this paper endorse you or your use of the work.
        #Noncommercial — You may not use this work for commercial purposes.

        Disclaimer:
        The calculation program provided is not meant to be a substitute for professional advice and are not to be used for medical diagnosis. Extensive effort has been exerted to make this software as accurate as possible. However, the accuracy and completeness of the information provided by this software cannot be guaranteed. This software is to be used as a guide only, and health care professionals should use sound clinical judgement and individualize therapy to each specific patient care situation. All calculations must be confirmed before clinical use or diagnostic purposes by qualified medical professionals. The authors make no claims whatsoever, expressed or implied, about the authenticity, accuracy, reliability, completeness or timeliness of the material, software, text, graphics and links given. IN NO EVENT SHALL THE AUTHORS BE LIABLE TO ANY PARTY FOR DIRECT, INDIRECT, SPECIAL, INCIDENTAL, OR CONSEQUENTIAL DAMAGES, INCLUDING LOST PROFITS, ARISING OUT OF THE USE OF THIS SOFTWARE AND ITS DOCUMENTATION, EVEN IF THE AUTHORS HAVE BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGE. THE AUTHORS SPECIFICALLY DISCLAIM ANY WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE. THE SOFTWARE PROVIDED HEREUNDER IS ON AN 'AS IS' BASIS, AND THE AUTHORS HAVE NO OBLIGATIONS TO PROVIDE MAINTENANCE, SUPPORT, UPDATES, ENHANCEMENTS, OR MODIFICATIONS.
        The code is quite complex, and it has not yet been extensively validated or tested, and in particular, there is no experience as of yet in using it in the pediatric population.   As problems with the code are identified, updates may be made available at the www.ureakinetics.org website.
        */


        /* BEGIN SECTION A. DEFINING VARIABLES AND FUNCTIONS --------------------------------------------------*/

        /*
        var ANTHRO
        var AMPUT
        var schd
        var KTOT_LABDAY
        var TACUDUR
        var TACBUN_SUM
        var TIMETOPRE
        var UUNCONC
        var UDUR
        var UVOL
        */
        /* SET DEBUG OPTION:  The default is zero.  If it is set to 1, a separate window will be opened, and intermediate debug variables will
        be shown for the first row of the input data table. */

        var DBG = 0;
        //var DBG=1.0

        var RECORDS = new Array()
        var ORIG_RECORDS = new Array()
        var month; var day; var year;
        var localTime = new Date()
        //var LABDAY
        var SEP
        //var RECORDS_TEST=new Array()
        var PATIENT = new Array()
        var LABDATE_I = new Array()
        var weekdays = new Array()
        var intervals = new Array()

        /*
        These (CPRE, DCPRE, CPREw, DCPREw, are the pre and postdialysis BUN values, ECF and whole body.  The values for the simulator loop, where Kru is set to zero, are preceded by the letter D.  Here we are simply defining these variables as arrays.
        */
        var CPRE = new Array()
        var SCPRE = new Array()
        var CPREw = new Array()
        var CPOST = new Array()
        var CPOSTw = new Array()
        var DCPRE = new Array()
        var DCPREw = new Array()
        var DCPOST = new Array()
        var DCPOSTw = new Array()
        var CELOOP = new Array()
        var VPOST_I = new Array()

        /*
        These rkk variables are intermediate variables in the Runge-Kutta equation set.
        */
        var rkk = new Array()
        var rkk2 = new Array()
        var rkk3 = new Array()
        var rkk4 = new Array()

        /*
        Concentration and Cw are the arrays of the ECF and whole body UN concentrations, respectively.  The D.. arrays are the same values in the simulator loop when Kru is set to zero.
        */
        var Concentration = new Array()
        var Cw = new Array()
        var DConcentration = new Array()
        var DCw = new Array()

        /*
        This var keeps track of weekly time in developing the weekly arrays.  Solver and simulator arrays, respectively.
        */
        var WEEK_TIME = new Array()
        var DWEEK_TIME = new Array()

        /*var G1P
        var V1P
        var KTV1PA
        var KTVEQ
        */

        var batch_window_name = "Batch_Results"
        var batchWindow
        var nrWindow = 0
        var curr_row = ""
        var window_name = "batch"

        /*
        FUNCTION_CALCULATE_TWO_POOL_NEW:  This is the start of the main function to calculate 2-pool values.  dt is the integration interval, which is here initialized to 1 minute.  In earlier versions, we allowed dt to be a user-generated input.  When the equations are solved without Runge-Kutta, a shorter dt interval gives more accurate results, but with Runge-Kutta, a dt value of 1 minute gives results indistinguishable from 0.01 minute.  This function
        does not end until much later.  ij is just a counter that is being initialized.
        */


        function load() {
            document.getElementById('ALERTNO').value = "100"

            VERSION = 2.15
            nrWindow = 0
            curr_row += ""
        }

        function Reset() {
            document.getElementById('DATA').value = ""
            document.getElementById('ALERTNO').value = "100"
        }



        function Calculate_two_pool_new() {

            var ij = 0
            var dt = 1


            /* Initially we had the option of setting Kc manually.  When Kc is set to 999, the program computes Kc(ml/min) as 16 times the postdialysis
          volume in L.  So for a patient with a V of 35 L, Kc would be 560 ml/min. In one part of the code we use the Tattersall equation to estimate an equilibrated URR to
          help get a better initial estimate of V2P from V1P.  Here we set the time constant at 30.7 min.  The Tattersall constant
          is used in only a very limited section of the code, to derive the initial estimate of V2P from V1P at the end of the
          1-pool section. */


            Kc = 999
            TATC = 30.7

            TACBUN_SUM = 0;
            TACUDUR = 0;
            UDUR = 0;
            UUNCONC = 0;
            UVOL = 0;
            UDUR = 0;
            TIMETOPRE = 0;
            NEWKRU = 0;
            KRU = 0;
            /*
            FUNCTION LOAD AND RESET:  Load and reset functions defined.  curr_row is the output var of the comma-delimited or semicolon-delimited write file.
            Reset programs the reset button on the form.
            */


            /* END SECTION A. DEFINING VARIABLES AND FUNCTIONS --------------------------------------------------*/






            /* BEGIN SECTION B. DEFINING BROWSER WINDOWS TO BE OPENED TO WRITE COMMA-DELIMITED OR SEMICOLON-DELIMITED OUTPUT FILE  -------------------*/

            /* Here we are opening two output windows, one (batchWindow) for the comma- or semicolon-delimited file, and the other (NewWindow) for the page-by-page report. With a page break after each set of outputs.
            This title row (REPORT,ANTHRO...) will be printed in batchWindow as the first row of the comma-delimited or semicolon delimited output file in the delimited output window.
            If redefining or changing variables to be output to the delimited window (under curr_row, later in the code)
            be careful to make sure that you also change this initial title row, so that the column titles will match the data.
            The initial 35 output vars are just the names of the 35 input vars, ending with QDPLUS. The OUTPUTS var is simply a spacer variable, set to zero, to separate the inputs (before) from the outputs (after).
            */

            /*
            These two convert functions are to convert commas to periods (conv) in one long string, and to convert periods to commas (conv2)
            */
            function conv(str) {
                var temp = str.split(",");
                var str = "";
                for (i = 0; i < temp.length; i++) {
                    if (i == 0)
                        str = temp[i];
                    else
                        str = str + "." + temp[i];
                }
                return str;
            }

            function conv2(str) {
                temp = str.split('.');
                if (temp[1] == null)
                    temp[1] = "";
                str = temp[0] + ',' + temp[1];
                return str;
            }

            PATIENT_RECORDS = document.getElementById('DATA').value
            ALERTNUM = document.getElementById('ALERTNO').value

            RECORDS = PATIENT_RECORDS.split('\n')

            /*
            Determines delimiter for header row based on what separator (SEP) is used in first row of input.  If more than four (;) are found in the first row, it assumes that (;) is the delimiter.
            */

            SEP = ","
            TEMP = RECORDS[0].split(';')
            count = TEMP.length
            if (count > 4) SEP = ";"


            batchWindow = window.open("", batch_window_name);
            batchWindow.document.write("<html><head><title>Row-by-row Solute-Solver results</title><style>table{font-size:10px;font-family:arial,helvetica,clean,sans-serif;background-color:#f5f5f5;}</style></head>")
            batchWindow.document.write("<body>")
            newWindow = window.open("", window_name);
            newWindow.document.write("<html><head><title>Page-by-page Solute-Solver results</title><STYLE TYPE='text/css'>P.pagebreakhere {page-break-before: always}</STYLE></head>")
            newWindow.document.write("<body>")
            newWindow.document.write("<BLOCKQUOTE>")
            batchWindow.document.write("<table class=\"body\" border=0 cellalign=\"top\">")

            /* writing header row for comma- or semi-colon delimited file. Version 2.10 - added estimated postBUN for 996 mode; this is var C2_REPORT*/
            if (SEP == ",") batchWindow.document.write("<tr><td nowrap>REPORT,ANTHRO,FAMPUTW,FAMPUTS,HTUNITS,WTUNITS,BUNUNITS,PTID,AGE,HEIGHT,SEX,LABDATE,LABDAYOFWK,SCHEDULE,KRUPS,PREBUN,POSTBUN,QB,QD,TDD,PREWEIGHT,POSTWEIGHT,ACCESS,KoA,DZERNAME,UUNCONC,UVOL,UDUR,TIMETOPRE,HDFPREDIL,HDFPOSTDIL,MODE,OCMKT-V-KD,EXTRA1,QDPLUS,INPUTS_OUTPUTS,VERSION,ERRORMES,INPUT_MODE,URR,spKT/V,KD_labday,Kdif,eqKt/V,G2P,PCRN_2P,V2PL,TAC_wb,PEAKBUN_wb,KRU_input,KRU_calc,DweeklyKt_V_maxw,FULLKRU_stdKt_V,Vant,V2PL/Vant,SA,Vant/S,D_SANSTDKTV,SAN_FULLKRU_TSTDKTV,EKRUave,est_postBUN,TACBUN_COL</td></tr>");
            if (SEP == ";") batchWindow.document.write("<tr><td nowrap>REPORT;ANTHRO;FAMPUTW;FAMPUTS;HTUNITS;WTUNITS;BUNUNITS;PTID;AGE;HEIGHT;SEX;LABDATE;LABDAYOFWK;SCHEDULE;KRUPS;PREBUN;POSTBUN;QB;QD;TDD;PREWEIGHT;POSTWEIGHT;ACCESS;KoA;DZERNAME;UUNCONC;UVOL;UDUR;TIMETOPRE;HDFPREDIL;HDFPOSTDIL;MODE;OCMKT-V-KD;EXTRA1;QDPLUS;INPUTS_OUTPUTS;VERSION;ERRORMES;INPUT_MODE;URR;spKT/V;KD_labday;Kdif;eqKt/V;G2P;PCRN_2P;V2PL;TAC_wb;PEAKBUN_wb;KRU_input;KRU_calc;DweeklyKt_V_maxw;FULLKRU_stdKt_V;Vant;V2PL/Vant;SA;Vant/S;D_SANSTDKTV;SAN_FULLKRU_TSTDKTV;EKRUave;est_postBUN;TACBUN_COL</td></tr>");


            for (ijk = 0; ijk < RECORDS.length; ijk++) {
                REPORT=null,ANTHRO=null,FAMPUTW=null,FAMPUTS=null,HTUNITS=null,WTUNITS=null,BUNUNITS=null,AGE=null,HEIGHT=null,SEX=null,LABDAY=null,LABDAYOFWK=null,LABDATE=null,LABDATE_I=[],day=null,month=null,year=null,SCHEDULE=null,QODMODE=null,WEEKLENGTH=null,S_NDAYS=null,NDAYS=null,test_SCHEDULE=null,KRUPS=null,INPUT_MODE=null,PREBUN=null,POSTBUN=null,URRP_init=null,QB=null,QD=null,TDD=null,PREWEIGHT=null,POSTWEIGHT=null,ERRORMES_PREWEIGHT=null,PREWEIGHT_ORIG=null,KOA_init=null,DZERNAME=null,UUNCONC=null,UVOL=null,UDUR=null,TIMETOPRE=null,HDFPREDIL=null,HDFPOSTDIL=null,HDFPRE=null,HDFPOST=null,HDF=null,MULTIPURPOSE=null,EXTRA1=null,KTV_996=null,QDPLUS=null,KOA_VITRO_UREA=null,UUNMG=null,TACBUN_COL=null,KRUMEST=null,QDDIF=null,QDPREDIL=null,QDPOSTDIL=null,QDTOT=null,QBC=null,QBW=null,DILUTION_FACTOR=null,KOA_VIVOVITROUREA=null,KOA_VIVO_UREA=null,SPECMODE=null,CONVECTION=null,KDIF_UREA=null,KCONVECT_EUDIAL=null,KTOT_LABDAYHDF_EUDIAL=null,KTOT_LABDAY=null,KDIF=null,EZ=null,ANTWEIGHT=null,HEIGHTCM=null,MEDIANVSRATIO=null,SA=null,VANTM=null,VANTF=null,GENDER=null,S_SCHEDULE=null,DW1=null,CA=null,CB=null,CD=null,ICOUNT=null,KTVDAUG=null,KTVEST=null,ADJ=null,AJDOLD=null,GBREAK=null,Z=null,VPOST=null,C=null,DV=null,DW=null,V0=null,T=null,KTOT_HDF_EUDIAL=null,K=null,VF=null,EXPN=null,JJ=null,abs_val=null,gmatch=null,GOLD1P=null,ADJOLD=null,KRU=null,ADJPROD=null,GADJ=null,G=null,GTARGET=null,G1P=null,V1P=null,V1PL=null,KTV1PA=null,PCRN1P=null,NEWKRU=null,KTVEQ=null,AFACTOR=null,LOGPOSTEQ=null,POSTEQ=null,FDP1=null,VRATIO1=null,V2PL_est=null,V2P_est=null,TATEKTV307=null,Kc=null,V0_init=null,intervals=[],dt_init=null,DR=null,Vi=null,FOR2PLOOP=null,KTOT=null,TACUDUR=null,TACBUN_SUM=null,dt=null,Qff=null,Vepre=null,VV_LDAY=null,QF_LABDAY=null,rkk=[],VV1_LDAY=null,Ce_LDAY1=null,Ci_LDAY1=null,rkk2=[],VV2_LDAY=null,Ce_LDAY2=null,Ci_LDAY2=null,rkk3=[],VV3_LDAY=null,Ce_LDAY3=null,Ci_LDAY3=null,rkk4=[],fract_errorV=null,fract_errorK2PFROMV=null,C2=null,Vepost=null,Nr_time_steps_adjustV=null,TA=null,TID=null,TID_ROUND=null,TB=null,Nr_time_steps=null,VV=null,LASTSLICE=null,WEEK_TIME=[],Concentration=[],Cw=[],Cepre_end=null,Cipre_end=null,VVpre_end=null,CiCeRatio=null,fract_error=null,OldG=null,PDIFG=null,iter_num=null,schd=null;
                ID_PATIENT = null;
                if (RECORDS[ijk] == "") continue

                /*
                Here on a row-by-row basis, checking for (;), and if > 4 found, all commas are converted to periods, so Euro-mode comma-decimal input can be used by Javascript.
                */
                ORIG_RECORDS[ijk] = RECORDS[ijk]
                SEP = ",";
                TEMP = RECORDS[ijk].split(';')
                count = TEMP.length
                if (count > 4) {
                    SEP = ";"
                    RECORDS[ijk] = conv(RECORDS[ijk]);
                }


                /* END SECTION B. DEFINING BROWSER WINDOWS TO BE OPENED TO WRITE COMMA-DELIMITED OR SEMICOLON-DELIMITED OUTPUT FILE  -------------------*/






                /* BEGIN SECTION C. CHECKING FOR VALID INPUT  -------------------*/
                /*
                We initially check to make sure that there are 35 comma-separated entries in each input row, and then perform a number of
                checks on the input data, which can be altered as needed.  As a first step the RECORDS var (each row) is split up by commas, and then each var is assigned to the PATIENT array.
                There are 35 input vars, but in JavaScript, arrays always begin with zero, so the first var, REPORT, is PATIENT[0], and the
                last var QDPLUS is PATIENT[30].
                */


                PATIENT = RECORDS[ijk].split(SEP);
                ID_PATIENT = PATIENT[7]
                curr_row = "SubjectID: " + ID_PATIENT + " -- "

                if (PATIENT.length != 35) {
                    curr_row += "Insufficient number of row arguments. You must have 35 entries.";
                    batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>");
                    continue;
                }


                curr_row += ORIG_RECORDS[ijk] + SEP


                REPORT = PATIENT[0]
                REPORT = REPORT.toLowerCase();
                if (REPORT != 'y' && REPORT != 'n') {
                    curr_row += "Error! Acceptable values for REPORT are Y,y,N,n";
                    batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>");
                    continue;
                }



                ANTHRO = PATIENT[1] // Y/N
                ANTHRO = ANTHRO.toLowerCase();
                if (ANTHRO != 'y' && ANTHRO != 'n') {
                    curr_row += "Error! Acceptable values for ANTHRO are Y,y,N,n";
                    batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>");
                    continue;
                }



                FAMPUTW = parseFloat(PATIENT[2])
                if (FAMPUTW < 0 && FAMPUTW > 50) {
                    curr_row += "Error! Acceptable range values for FAMPUTW are from 0 to 50";
                    batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>");
                    continue;
                }



                FAMPUTS = parseFloat(PATIENT[3])
                if (FAMPUTS < 0 && FAMPUTS > 50) {
                    curr_row += "Error! Acceptable range values for FAMPUTS are from 0 to 50";
                    batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>");
                    continue;
                }
                if (FAMPUTW > 0 && FAMPUTS == 0) {
                    curr_row += "Error! If FAMPUTW > 0, then FAMPUTS must be > 0 also.";
                    batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>");
                    continue;
                }
                if (FAMPUTS > 0 && FAMPUTW == 0) {
                    curr_row += "Error! If FAMPUTS > 0, then FAMPUTW must be > 0 also.";
                    batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>");
                    continue;
                }



                HTUNITS = PATIENT[4]
                HTUNITS = HTUNITS.toLowerCase()
                if (HTUNITS != 'in' && HTUNITS != 'cm') {
                    curr_row += "Error! Acceptable values for HTUNITS are IN,CM,in,cm";
                    batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>");
                    continue;
                }



                WTUNITS = PATIENT[5]
                WTUNITS = WTUNITS.toLowerCase()
                if (WTUNITS != 'lb' && WTUNITS != 'kg') {
                    curr_row += "Error! Acceptable values for WTUNITS are LB,KG,lb,kg";
                    batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>");
                    continue;
                }


                BUNUNITS = PATIENT[6]
                BUNUNITS = BUNUNITS.toLowerCase()
                if (BUNUNITS != 'mg/dl' && BUNUNITS != 'mmol/l') {
                    curr_row += "Error! Acceptable values for BUNUNITS are mg/dL,mmol/L,mg/dl, mmol/l";
                    batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>");
                    continue;
                }



                if (PATIENT[8] != "na") {
                    AGE = parseFloat(PATIENT[8])
                    if (AGE < 0.1 || AGE > 100) {
                        curr_row += "Error! Acceptable range values for AGE are from 0.1 to 100"
                        batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>");
                        continue
                    }
                }
                else AGE = ""



                if (PATIENT[9] != "na") {
                    HEIGHT = parseFloat(PATIENT[9])
                    if (HTUNITS == "cm") HEIGHT = HEIGHT * 0.3937
                    //HEIGHT if age>13, 40-84 inches, or similar range in cm
                    if (AGE > 13) {
                        if (HEIGHT < 40 || HEIGHT > 84) {
                            curr_row += "Error! For AGE > 13 the HEIGHT must be between 40 to 84 inches"
                            batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>");
                            continue
                        }
                    }
                }
                else HEIGHT = ""

                if (ANTHRO == 'y') {
                    if (PATIENT[9] == "na" || PATIENT[8] == "na") {
                        curr_row += "Error! If ANTHRO=y you must supply HEIGHT and AGE, na is not allowed!"
                        batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>");
                        continue
                    }
                }

                if (ANTHRO == 'y') {
                    var probe_SEX = PATIENT[10]
                    probe_SEX = probe_SEX.toLowerCase()
                    if (probe_SEX != 'm' && probe_SEX != 'f') {
                        curr_row += "Error! Acceptable values for SEX are M,m,F,f";
                        batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>");
                        continue;
                    }

                    if (probe_SEX == "m") SEX = 1
                    if (probe_SEX == "f") SEX = 2
                }
                else
                    SEX = 'na'


                LABDAYOFWK = "NA"
                if (PATIENT[11] == "na") {
                    LABDATE = " "
                    LABDAYOFWK = PATIENT[12]
                    if (LABDAYOFWK < 1 || LABDAYOFWK > 7) {
                    }

                    if (LABDAYOFWK == 1) LABDAY = "Mon"
                    if (LABDAYOFWK == 2) LABDAY = "Tues"
                    if (LABDAYOFWK == 3) LABDAY = "Wed"
                    if (LABDAYOFWK == 4) LABDAY = "Thurs"
                    if (LABDAYOFWK == 5) LABDAY = "Fri"
                    if (LABDAYOFWK == 6) LABDAY = "Sat"
                    if (LABDAYOFWK == 7) LABDAY = "Sun"
                }
                else {
                    LABDATE_I = PATIENT[11].split('-')//LABDATE - must be valid date, from 1-Jan-2000 - 31-Dec-2025
                    day = LABDATE_I[0]
                    month = getMonthNumber(LABDATE_I[1]) /* Modified to Accept month as Jan-Dec, also jan-dec*/
                    year = LABDATE_I[2]

                    var febMaxDate = daysInFebruary(year);

                    if (day < 1 || day > 31) {
                        curr_row += "Error - labdate (day) format! Acceptable values for labdate are from 1-Jan-2000 to 31-Dec-2025";
                        batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>");
                        continue
                    }

                    /* Checks for date in February month*/
                    if ((month == 2) && (day > febMaxDate)) {
                        curr_row += "Error - labdate (February date) format! In the year " + year + " February has valid dates up to " + febMaxDate + " only";
                        batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>");
                        continue
                    }

                    if (month < 1 || month > 12) {
                        curr_row += "Error - labdate (month) format! Acceptable values for labdate are from 1-Jan-2000 to 31-Dec-2025";
                        batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>");
                        continue
                    }

                    if (year < 2000 || year > 2025) {
                        curr_row += "Error - labdate (year) format! Acceptable values for labdate are from 1-Jan-2000 to 31-Dec-2025";
                        batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>");
                        continue
                    }

                    localTime.setMonth(month - 1)
                    localTime.setDate(day)
                    localTime.setYear(year)

                    LABDATE = PATIENT[11]

                    Lab_Day(localTime.getDay())

                    if (LABDAY == "Mon") LABDAYOFWK = 1
                    if (LABDAY == "Tues") LABDAYOFWK = 2
                    if (LABDAY == "Wed") LABDAYOFWK = 3
                    if (LABDAY == "Thurs") LABDAYOFWK = 4
                    if (LABDAY == "Fri") LABDAYOFWK = 5
                    if (LABDAY == "Sat") LABDAYOFWK = 6
                    if (LABDAY == "Sun") LABDAYOFWK = 7
                }

                SCHEDULE = PATIENT[13]
                /* This was the variable that was causing problems with IE 6.0 and 7.0.  So we got around it by defining
                a new var schd.  The string was not being split up properly. */

                SCHEDULE = SCHEDULE.toLowerCase()
                QODMODE = 0
                WEEKLENGTH = 10080
                if (SCHEDULE == "qod") { QODMODE = 1; WEEKLENGTH = 8640; S_NDAYS = 3.5; NDAYS = 3; }
                if (QODMODE == 0) {
                    schd = new Array();
                    schd = PATIENT[13].split("");

                    var test_LABDAYOFWK = 0;
                    var test_SCHEDULE = 0;

                    for (var it = 0; it < schd.length; it++) {
                        if (LABDAYOFWK == schd[it]) { test_LABDAYOFWK = 1; break; }
                    }

                    /* Added for validating the SCHEDULE entry */

                    for (var its = 0; its < schd.length; its++) {
                        var nsch = parseInt(schd[its])
                        if (!((nsch >= 1) && (nsch <= 7))) {
                            test_SCHEDULE = 1
                            break
                        }
                    }

                    if (test_SCHEDULE) {
                        curr_row += "Error - schedule format! You must use days as numbers from 1 to 7 or have qod in this field";
                        batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                        continue
                    }

                    var test_SCHEDULE1 = 0;
                    var test_SCHEDULE2 = 0;
                    for (var its = 0; its < schd.length; its++) {
                        var nsch1 = parseInt(schd[its])
                        var nsch2 = 0
                        if (its < schd.length) {
                            nsch2 = parseInt(schd[its + 1])
                            if (nsch2 < nsch1) {
                                test_SCHEDULE1 = 1
                                break
                            }

                            if (nsch1 == nsch2) {
                                test_SCHEDULE2 = 1
                                break
                            }
                        }
                    }

                    if (test_SCHEDULE1) {
                        curr_row += "Error - schedule format! The numbers for dialysis days should be in ascending order";
                        batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                        continue
                    }

                    if (test_SCHEDULE2) {
                        curr_row += "Error - schedule format! You must use unique numbers for dialysis days between 1 to 7";
                        batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                        continue
                    }
                    /* End of Schedule Validation */

                    if (test_LABDAYOFWK == 0) {
                        curr_row += "Error - labdate or day of the week must be one of the scheduled dialysis days";
                        batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                        continue
                    }

                    if (schd.length < 1 || schd.length > 7) {
                        curr_row += "Error - schedule length format! Acceptable values for number of dialysis days per week is 2 to 7";
                        batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                        continue
                    }

                } // end if QODMODE=0

                KRUPS = parseFloat(PATIENT[14])
                if ((KRUPS < 0 || KRUPS > 20) && KRUPS != 999) {
                    curr_row += "Error.KRU is between 0 and 20, or equal 999";
                    batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                    continue
                }


                INPUT_MODE = PATIENT[31]


                PREBUN = parseFloat(PATIENT[15])




                POSTBUN = PATIENT[16];


                if (INPUT_MODE == "996" && POSTBUN != "na") {
                    curr_row += "POSTBUN must be 'na' when INPUT_MODE is 996 (PreBUN only mode)";
                    batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                    continue
                }


                /*
                Here we are limiting the input BUN ranges.  You can change the upper bound here (both mmol/L and mg/dL) if you have preBUN values
                greater than 180.  The program will work all the way down to a POSTBUN of 1.0 mg/dL, but there is an additional check for the URR,
                so that an attempt to calculate kinetics when the URR is ridiculously high is also bypassed.
                */


                if (INPUT_MODE != "996") {
                    POSTBUN = parseFloat(PATIENT[16]);
                    URRP_init = 100 - (PREBUN - POSTBUN) / PREBUN;
                    if (BUNUNITS == "mmol/l") {


                        if (PREBUN < 3.57 || PREBUN > 64.3) {
                            curr_row += "Error.PREBUN must be between 3.57 and 64.3 mmol/L";
                            batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                            continue
                        }

                        if (POSTBUN < 0.357 || POSTBUN > 35.7) {
                            curr_row += "Error.POSTBUN must be between 0.357 and 35.7 mmol/L";
                            batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                            continue
                        }
                    }

                    if (BUNUNITS == "mg/dl") {

                        if (PREBUN < 10 || PREBUN > 280) {
                            curr_row += "Error.PREBUN must be between 10-280 mg/dL";
                            batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                            continue
                        }

                        if (POSTBUN < 1 || POSTBUN > 100) {
                            curr_row += "Error.POSTBUN must be between 1-100 mg/dL";
                            batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                            continue
                        }

                    } // endif BUNUNITS=mg/dl

                } // endif for INPUT_MODE ne 996



                QB = parseFloat(PATIENT[17])
                if (QB < 50 || QB > 600) {
                    curr_row += "Error.QB must be between 50 and 600";
                    batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                    continue
                }

                QD = parseFloat(PATIENT[18])
                if (QD > 900) {
                    curr_row += "Error.QD should be less than 900.  If you are trying to use Kd and V-input modes, these now should be added to col. 32";
                    batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                    continue
                }


                /*
                If Qb and Qd are equal, the single-pool exact solution equations blow up
                */

                if (QB == QD) { QD = QD + 0.1 }





                TDD = parseFloat(PATIENT[19])
                if (TDD < 30 || TDD > 720) {
                    curr_row += "Error.TDD must be between 30 and 720 min";
                    batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                    continue
                }
                TDD = parseInt(TDD)


                PREWEIGHT = parseFloat(PATIENT[20])


                POSTWEIGHT = parseFloat(PATIENT[21])


                if (WTUNITS == "lb") { PREWEIGHT = PREWEIGHT * 0.453592; POSTWEIGHT = POSTWEIGHT * 0.453592 }
                if (PREWEIGHT < 3 || PREWEIGHT > 240) {
                    curr_row += "Error.PREWEIGHT must be between 3 and 240 kg.";
                    batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                    continue
                }
                if (POSTWEIGHT < 3 || POSTWEIGHT > 200) {
                    curr_row += "Error.POSTWEIGHT must be between 3 and 200 kg";
                    batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                    continue
                }


                if (POSTWEIGHT < (0.80 * PREWEIGHT)) {
                    curr_row += "Error.POSTWEIGHT must be at least 80 percent of PREWEIGHT";
                    batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                    continue
                }

                ERRORMES_PREWEIGHT = "none";
                PREWEIGHT_ORIG = PREWEIGHT;
                if (PREWEIGHT <= (POSTWEIGHT + 0.10)) { PREWEIGHT = POSTWEIGHT + 0.10; ERRORMES_PREWEIGHT = "PreWt reset to PostWt plus 0.10kg"; }
                var WEIGHTLOSS = PREWEIGHT - POSTWEIGHT

                var SL = TDD / 60
                QF = WEIGHTLOSS * 1000 / (SL * 60)


                /*
                The access variable is not used.  It is included here only to make it easier for those who might wish to add a cardiopulmonary recirculation section to the code.
                But in the input file it must be u, a, or v.
                */

                if (PATIENT[22] != 'u' && PATIENT[22] != 'a' && PATIENT[22] != 'v') {
                    curr_row += "Error.ACCESS has values u,a,v";
                    batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                    continue
                }

                if (PATIENT[22] == "u") ACCESS = 0
                if (PATIENT[22] == "a") ACCESS = 1
                if (PATIENT[22] == "v") ACCESS = 2



                /*
                Column 22 is used for the KoA. The allowable input ranges are 200 to 2000.
                */
                KOA_init = parseFloat(PATIENT[23])


                KOA_init = parseFloat(PATIENT[23])
                if (KOA_init != "na") {
                    if (KOA_init < 200 || KOA_init > 2000) {
                        curr_row += "Error.KOA must be between 200 and 2000";
                        batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                        continue
                    }
                }


                /*
                The program reads the urine collection vars in cols 26-29 only if KRUPS is set to 999.  That gives the program instructions
                to compute Kru from input urinary urea collection values.  Otherwise these vars are set to zero and the value of Kru is taken from
                the KRUPS var.
                */

                DZERNAME = PATIENT[24]
                if (KRUPS == 999) {
                    UUNCONC = parseFloat(PATIENT[25])
                    UVOL = parseFloat(PATIENT[26])
                    UDUR = parseFloat(PATIENT[27])
                    TIMETOPRE = parseFloat(PATIENT[28])


                    if (BUNUNITS == "mmol/l") {

                        if (UUNCONC < 17.86 || UUNCONC > 1786) {
                            curr_row += "UUNCONC must be between 17.86 and 1786 mmol/L";
                            batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                            continue
                        }
                    }

                    if (BUNUNITS == "mg/dl") {

                        if (UUNCONC < 50 || UUNCONC > 5000) {
                            curr_row += "UUNCONC must be between 50 and 5000 mg/dL";
                            batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                            continue
                        }
                    }


                    if (UVOL < 0 || UVOL > 15000) {
                        curr_row += "UVOL must be between 0 and 15000";
                        batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                        continue
                    }


                    if (UDUR < 360 || UDUR > 10000) {
                        curr_row += "UDUR must be between 360 and 10000";
                        batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                        continue
                    }



                    if (TIMETOPRE < 0 || TIMETOPRE > 1440) {
                        curr_row += "TIMETOPRE is between 0 and 1440";
                        batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                        continue
                    }
                }
                else {
                    UUNCONC = 0
                    UVOL = 0
                    UDUR = 0
                    TIMETOPRE = 0
                }


                HDFPREDIL = (PATIENT[29])
                HDFPOSTDIL = (PATIENT[30])

                if (HDFPREDIL == "na" || HDFPOSTDIL == "na") {
                    curr_row += "HDF variables must be numeric.  Enter 0 if zero. ";
                    batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                    continue
                }
                HDFPREDIL = 0
                HDFPOSTDIL = 0

                HDFPREDIL = parseFloat(PATIENT[29])
                HDFPOSTDIL = parseFloat(PATIENT[30])

                HDFPRE = 0
                HDFPOST = 0

                if (HDFPREDIL != "0") HDFPRE = 1
                if (HDFPOSTDIL != "0") HDFPOST = 1

                HDF = 0
                if (HDFPRE > 0 || HDFPOST > 0) HDF = 1

                /*
                EXTRA1 is just a pass through var except in 996 mode, where it is used to input urea Vd.
                */

                MULTIPURPOSE = parseFloat(PATIENT[32]);
                EXTRA1 = PATIENT[33]


                if (INPUT_MODE == "996") {
                    //MULTIPURPOSE=parseFloat(MULTIPURPOSE);
                    EXTRA1 = parseFloat(EXTRA1);
                    POSTBUN = 0.3 * PREBUN;
                    KTV_996 = MULTIPURPOSE / EXTRA1;
                    if (KTV_996 < 0.3 || KTV_996 > 5.0) {
                        curr_row += "Input estimated Kt/V is out of bounds (0.3 to 5.0)";
                        batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                        continue
                    }

                }


                QDPLUS = PATIENT[34]
                //    curr_row+=ORIG_RECORDS[ijk]+SEP

                /* END SECTION C. CHECKING FOR VALID INPUT  -------------------*/









                /* SECTION D. DEFINING THE VARS TO BE USED IN THE ONE_POOL AND TWO_POOL SEGMENT SUBROUTINES -------------------*/

                /*
                Here we are defining the variables to be used in the one-pool segment and two-pool segments of the code.  These used to be separate
                files, but were incorporated into one main file.  We also specify that the input KOA value is KOA_init.  This is so we later transform
                this user-entered KOA value to an in vivo KOA.  Again, if the input file structure is changed, you must also change the input variables
                accordingly in the rows below to be used by the one- and two-pool segments in their calculations.
                */
                var TOOMANYI = 0;
                TOOMANYI = parseInt(TOOMANYI);

                KOA_VITRO_UREA = KOA_init
                clean_arrays()

                if (BUNUNITS == 'mmol/l') {
                    PREBUN = 2.8 * PREBUN
                    if (INPUT_MODE != "996") POSTBUN = 2.8 * POSTBUN
                    UUNCONC = 2.8 * UUNCONC
                }
                /* KoA is altered in the program, so we store the input value by setting KOA_original to KOA before it is modified.
                  */

                //  var KOA_original=KOA


                /*
                Opens the debug window in a separate browser window if DBG is set to 1.0.
                */

                if (DBG == 1) {
                    dbg_window_name = "dbg_batch_window"
                    dbgWindow = window.open("", dbg_window_name);
                }
                /* END SECTION D. DEFINING THE VARS TO BE USED IN THE ONE_POOL AND TWO_POOL SEGMENT SUBROUTINES -------------------*/





                /* BEGIN SECTION F:  Computing URR, and urine collection variables.  The amount collected as volume x concentration.  The initial guess for plasma BUN
                during the collection period is 90 percent of the pre value.  Then there is a rough and ready check of the values submitted.  If they
                point to a value less than zero or greater than 15, an alert is issued.
                KRUPS = KRU_prespecified.  If KRU is input as 999, this means that the user wants the program to compute the KRU from the urine values.
                KRUMEST is the initial, rough estimate of KRU, which is needed to compute the approximate values for G1P and V1P from single-pool kinetics.
                */

                UUNMG = UVOL * UUNCONC / 100
                TACBUN_COL = (0.9 * PREBUN / 100)
                KRUMEST = (UUNMG / TACBUN_COL) / UDUR
                if (KRUMEST < 0 || KRUMEST > 15) {
                    KRUMEST = 0;
                    alert("Urinary collection data error - Kru > 15" + " PATIENT_ID = " + ID_PATIENT); return
                }
                if (KRUPS == 999) {
                    KRU = KRUMEST
                } else { KRU = KRUPS }


                /* END SECTION F. */


                /*
                SECTION G.  INITIAL DIALYZER CLEARANCE COMPUTATION.
                Here we are computing the initial Lab Day dialyzer clearance.  C1 and C2 are expressed as blood water values in mg per mL.
                G is initialized at 2 mg per min.  This is a low value, but avoids crashes during G iteration and adjustment in the 1-pool code.  It is
                better if G is adjusted upwards from a very low value.  The in vivo KOA (KOA) is computed from the user-supplied in vitro value using
                an empiric equation derived from the HEMO study experience.  SL is session length in hours. QBC is the corrected blood flow rate. In a
                previous version, we corrected for prepump negative pressure compression of the tubing in the rotary pump segment.  The current version
                does not make this correction, but it can be added here. Kdif is the diffusive dialyzer clearance, and KTOT incorporates the convective component.
                We give the option for the user to supply a Kd, which is a KTOT value, and put it into the MULTIPURPOSE column, in which case INPUT_MODE must be input as 999.
                We treat this input value as Kd with a convective component, so we need to back out a Kdif to be able to compute KTOT values for each dialysis day.
                */




                /* This is a trap for patients with URR values that are just not believeable.  */

                var KTVDAUG_test = -Math.log(POSTBUN / PREBUN)

                if (KTVDAUG_test >= 3.0) {
                    curr_row += "URR is too high; check your postBUN";
                    batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                    continue
                }

                if (KTVDAUG_test >= 2.66 && INPUT_MODE == 998) {
                    curr_row += "URR is too high; check your postBUN";
                    batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                    continue
                }


                var C1 = PREBUN / 93.
                var C2 = POSTBUN / 93.
                var G = 2.
                QDDIF = QD - HDFPREDIL - HDFPOSTDIL
                if (QDDIF < 1.0) QDDIF = 0.1
                QDPREDIL = QDDIF + HDFPREDIL;
                QDPOSTDIL = QDDIF + HDFPOSTDIL;
                QDTOT = QDDIF + HDFPREDIL + HDFPOSTDIL;
                if (QDPLUS == 1) QDDIF = QD;

                QBC = QB;
                QBW = 0.894 * QB + HDFPREDIL;
                DILUTION_FACTOR = 0.894 * QB / QBW;

                /* UREA SETTINGS */
                KOA_VIVOVITROUREA = 0.537;


                if (QDDIF < 501) {
                    KOA_VIVO_UREA = KOA_VIVOVITROUREA * KOA_init * (1 + 0.0549 * (QDDIF - 500) / 300);
                } else {
                    KOA_VIVO_UREA = KOA_VIVOVITROUREA * KOA_init;
                }
                //  KOA = 0.574 * KOA_init * (1 + 0.0549 * (QDDIF-500)/300);

                var SL = TDD / 60.;

                var SPECMODE = 0
                //****************997MODE**************************************
                if (INPUT_MODE == "997") {

                    if (PATIENT[32] == "na") {
                        curr_row += "No KT value has been written after the 997 in the third last column.";
                        batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                        continue
                    }

                    INPUT_MODE = parseFloat(INPUT_MODE);
                    MULTIPURPOSE = parseFloat(MULTIPURPOSE);
                    KTOT_LABDAY = MULTIPURPOSE * 1000 / TDD;
                    SPECMODE = 1;


                    /*  Calculate KOA_VIVO_UREA */

                    var KTOT_LABDAY_UREA = MULTIPURPOSE * 1000 / TDD;
                    CONVECTION = (HDFPREDIL + HDFPOSTDIL + QF);

                    KDIF_UREA = (KTOT_LABDAY_UREA - DILUTION_FACTOR * CONVECTION) / (DILUTION_FACTOR - DILUTION_FACTOR * CONVECTION / QBW);

                    var EX_D = QBW * QDDIF / (QBW - QDDIF);
                    var EX_F = 1 - KDIF_UREA / QBW;
                    var EX_G = 1 - KDIF_UREA / QDDIF;
                    var EX_H = Math.log(EX_F / EX_G);
                    var KOA_VIVO_UREA = EX_D * EX_H;

                    var EZ = Math.exp(KOA_VIVO_UREA / (QBW) * (1 - (QBW) / QDDIF));
                    var KDIF_UREA = QBW * (EZ - 1) / (EZ - (QBW) / QDDIF);
                    var KDIF = KDIF_UREA;
                    KCONVECT_EUDIAL = (QBW - KDIF) / QBW * (QF + HDFPREDIL + HDFPOSTDIL);
                    KTOT_LABDAYHDF_EUDIAL = (KDIF + KCONVECT_EUDIAL) * DILUTION_FACTOR;

                    KTOT_LABDAY = KTOT_LABDAYHDF_EUDIAL;

                    KDIF = (KTOT_LABDAY - DILUTION_FACTOR * CONVECTION) / (DILUTION_FACTOR - DILUTION_FACTOR * CONVECTION / QBW);

                }
                //****************999MODE**************************************
                if (INPUT_MODE == "999") {
                    INPUT_MODE = parseFloat(INPUT_MODE);
                    MULTIPURPOSE = parseFloat(MULTIPURPOSE);
                    KTOT_LABDAY = MULTIPURPOSE;
                    SPECMODE = 1;
                }

                if (INPUT_MODE == "999") {
                    if (KTOT_LABDAY > (0.95 * QB)) {
                        curr_row += "Error! Dialyzer urea clearance can be no greater than 95% of the blood flow rate.";
                        batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>");
                        continue;
                    }
                }

                if (INPUT_MODE == "999") {
                    if (PATIENT[32] == "na") {
                        curr_row += "No dialyzer clearance has been written after the 999 in the third to last column.";
                        batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                        continue
                    }
                }
                if (INPUT_MODE == "999") {
                    if (KTOT_LABDAY > (0.95 * QB)) {
                        curr_row += "Error! Dialyzer creatinine clearance can be no greater than 95% of the blood flow rate.";
                        batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>");
                        continue;
                    }



                }


                //****************998MODE**************************************
                if (INPUT_MODE == "998") {

                    if (PATIENT[32] == "na") {
                        curr_row += "No volume value has been written after the 998 in the third to last column.";
                        batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                        continue
                    }



                    INPUT_MODE = parseFloat(INPUT_MODE); MULTIPURPOSE = parseFloat(MULTIPURPOSE); SPECMODE = 1;
                    if (ANTHRO == 'y' && AGE < 11) { KOA_init = 400; } else { KOA_init = 900; }
                    if (QDDIF < 501) {
                        KOA_VIVO_UREA = KOA_VIVOVITROUREA * KOA_init * (1 + 0.0549 * (QDDIF - 500) / 300);
                    } else {
                        KOA_VIVO_UREA = KOA_VIVOVITROUREA * KOA_init;
                    }
                    // removed the K0A amplification by high Qd on 21 july 2016, due to changes in dialyzer design with more modern dialyzers.
                    var SL = TDD / 60.;
                    EZ = Math.exp(KOA_VIVO_UREA / QBW * (1 - QBW / QDDIF));  // Here we're using the Michaels equation to compute KDIF
                    KDIF = QBW * (EZ - 1) / (EZ - QBW / QDDIF);

                    KCONVECT_EUDIAL = (QBW - KDIF) / QBW * (QF + HDFPREDIL + HDFPOSTDIL);
                    KTOT_LABDAYHDF_EUDIAL = (KDIF + KCONVECT_EUDIAL) * DILUTION_FACTOR;
                    KTOT_LABDAY = KTOT_LABDAYHDF_EUDIAL;

                    CONVECTION = (HDFPREDIL + HDFPOSTDIL + QF);
                    KDIF = (KTOT_LABDAY - DILUTION_FACTOR * CONVECTION) / (DILUTION_FACTOR - DILUTION_FACTOR * CONVECTION / QBW);

                }


                //******************************996MODE************************************
                if (INPUT_MODE == "996") {

                    if (PATIENT[32] == "na") {
                        curr_row += "No KT value has been written after the 996 in the third last column.";
                        batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                        continue
                    }

                    if (PATIENT[33] == 'na' || PATIENT[33] == 'extra1') {
                        curr_row += "No volume input has been written after the 996 in the second last column.";
                        batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                        continue
                    }

                }

                if (INPUT_MODE == "996") { INPUT_MODE = parseFloat(INPUT_MODE); MULTIPURPOSE = parseFloat(MULTIPURPOSE); KTOT_LABDAY = MULTIPURPOSE * 1000 / TDD; SPECMODE = 1; }

                /* We had 2 of these traps.  Then consolidated them into one setting KTVest and KTVDAUGest equal to one another. */


                if (INPUT_MODE == "996") {

                    CONVECTION = (HDFPREDIL + HDFPOSTDIL + QF);
                    KDIF = (KTOT_LABDAY - DILUTION_FACTOR * CONVECTION) / (DILUTION_FACTOR - DILUTION_FACTOR * CONVECTION / QBW);

                    /*  Calculate KOA_VIVO_UREA */
                    var EX_D = QBW * QDDIF / (QBW - QDDIF);
                    var EX_F = 1 - KDIF / QBW;
                    var EX_G = 1 - KDIF / QDDIF;
                    var EX_H = Math.log(EX_F / EX_G);

                    //using the Michaels equation to compute the in vivo KoA urea from the input value of in vivo urea clearance.
                    var KOA_VIVO_UREA = EX_D * EX_H;


                    var SPECMODE = 1;

                    if (KTOT_LABDAY > (0.95 * QB)) {
                        curr_row += "Error! Dialyzer urea clearance can be no greater than 95% of the blood flow rate.";
                        batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>");
                        continue;
                    }
                }


                //***************END 99xMODES****************************

                var KTVest = KTVDAUG_test
                if (SPECMODE == 0) MODE = "Default: Kd from K<sub>0</sub>A|Qb|Qd";
                if (INPUT_MODE == "997") MODE = "997: Kd from OCM KT";
                if (INPUT_MODE == "998") MODE = "998: Kd from Volume (experimental)";
                if (INPUT_MODE == "999") MODE = "999: Kd direct input";
                if (INPUT_MODE == "996") MODE = "996: PostBUN from KT|V|PreBUN (experimental)";


                if (SPECMODE == "0") {
                    if (QDDIF < 501) {
                        KOA_VIVO_UREA = KOA_VIVOVITROUREA * KOA_init * (1 + 0.0549 * (QDDIF - 500) / 300);
                    } else {
                        KOA_VIVO_UREA = KOA_VIVOVITROUREA * KOA_init;
                    }

                    EZ = Math.exp(KOA_VIVO_UREA / QBW * (1 - QBW / QDDIF));  // Here we're using the Michaels equation to compute KDIF
                    KDIF = QBW * (EZ - 1) / (EZ - QBW / QDDIF);

                    KCONVECT_EUDIAL = (QBW - KDIF) / QBW * (QF + HDFPREDIL + HDFPOSTDIL);
                    KTOT_LABDAYHDF_EUDIAL = (KDIF + KCONVECT_EUDIAL) * DILUTION_FACTOR;
                    KTOT_LABDAY = KTOT_LABDAYHDF_EUDIAL;

                    CONVECTION = (HDFPREDIL + HDFPOSTDIL + QF);
                    KDIF = (KTOT_LABDAY - DILUTION_FACTOR * CONVECTION) / (DILUTION_FACTOR - DILUTION_FACTOR * CONVECTION / QBW);

                }



                if (SPECMODE != "0") {

                    CONVECTION = (HDFPREDIL + HDFPOSTDIL + QF);
                    KDIF = (KTOT_LABDAY - DILUTION_FACTOR * CONVECTION) / (DILUTION_FACTOR - DILUTION_FACTOR * CONVECTION / QBW);

                }



                if (DBG == 1) {
                    dbgWindow.document.write("<br>" + "WEIGHTLOSS= " + WEIGHTLOSS.toString() + " SL = " + SL.toString() + "<br>")
                    dbgWindow.document.write("<br>" + "K<sub>0</sub>A= " + KOA_VIVO_UREA.toString() + " KOA_init = " + KOA_init.toString() + "<br>")
                    dbgWindow.document.write("<br>" + "QF= " + QF.toString() + " KTOT_LABDAY = " + KTOT_LABDAY.toString() + "<br>")
                }



                /* BEGIN SECTION H: ANTHROPOMETRICS/AMPUTATION SECTION ------------------------------------------------------------*/

                /*
                Here we compute anthropometrics. For VANT we use Watson for age greater than 19, and Morgenstern for age 19 and below,
                For S we use Dubois for age greater than 19 and Gehan and George for age 19 and below, per the 2006 PD KDOQI Adequacy Guideline recommendations.
                For amputees, we follow the recommendations detailed in Appendix E of the 2000 PD KDOQI Adequacy Guidelines.  Col 2 input, FAMPUTW is the percent
                loss due to amputation.  We first calculate a variable called ANTWEIGHT from the postdialysis weight (POSTWEIGHT) which is what the weight would
                have been or was prior to amputation. Then we apply the anthropometric equations for V and S, to get a value using ANTWEIGHT.  Then, this is reduced
                in the case of amputation.  For V, we multiply V by 1.0 minus 0.01 times FAMPTW, and for S, we multiply S by 1.0 minus 0.01 times FAMPUTS.
                */

                /* -------------------------------------------------------------------------------------------------------------------*/

                ANTWEIGHT = POSTWEIGHT / (1.0 - 0.01 * FAMPUTW)
                HEIGHTCM = HEIGHT * 2.54
                MEDIANVSRATIO = 20

                if (ANTHRO == 'y') {
                    if (AGE < 20) {

                        MEDIANVSRATIO = 17.5

                        // Gehan & George
                        SA = 0.0235 * Math.pow(ANTWEIGHT, 0.51456) * Math.pow(HEIGHTCM, 0.42246);

                        // Morgenstern for VANTM and VANTF
                        HW = HEIGHTCM * ANTWEIGHT;
                        VANTM = 0.10 * Math.pow(HW, 0.68) - 0.37 * ANTWEIGHT;
                        VANTF = 0.14 * Math.pow(HW, 0.64) - 0.35 * ANTWEIGHT;

                    }
                    else if (AGE >= 20) {
                        //DuBois & DuBois
                        SA = 0.007184 * Math.pow(ANTWEIGHT, 0.425) * Math.pow(HEIGHTCM, 0.725)
                        //Watson
                        VANTM = 2.447 - 0.09516 * AGE + 0.1074 * HEIGHTCM + 0.3362 * ANTWEIGHT;
                        VANTF = 0 - 2.097 + 0.1069 * HEIGHTCM + 0.2466 * ANTWEIGHT;

                    }

                    if (DBG == 1) {
                        dbgWindow.document.write("<br>" + "VANTM= " + VANTM.toString() + " SL = " + SL.toString() + "<br>")
                        dbgWindow.document.write("<br>" + "SA= " + SA.toString() + " KOA_init = " + KOA_init.toString() + "<br>")
                    }

                    /*
                    Now we adjust downwards the values for VANTM, VANTF, and S by multiplying by 1 minus FAMPUTW or FAMPUTS, respectively.
                    We also assign VANT to either VANTM or VANTF based on SEX
                    */

                    if (FAMPUTW > 0) {
                        VANTM = VANTM * (1.0 - 0.01 * FAMPUTW)
                        VANTF = VANTF * (1.0 - 0.01 * FAMPUTW)
                        SA = SA * (1.0 - 0.01 * FAMPUTS)


                    }

                }  // end if anthro==y statement

                if (SEX == 1) VANT = VANTM
                else if (SEX == 2) VANT = VANTF


                if (SEX == 1) GENDER = "male"
                else if (SEX == 2) GENDER = "female"
                else GENDER = "na"

                /* END SECTION H:  ANTHROPOMETRICS/AMPUTATION SECTION ---------------------------------------------------------------------*/







                /* BEGIN SECTION I:  SET UP SCHEDULE AND INTERVAL VARS --------------------------------------------------------------------*/

                /*
                We set this up on a 14-day schedule as part of another app that graphs the outputs beginning on Monday morning.  We treat the LABDAY as the
                initial day of the week for the purposes of projecting a urea concentration profile, so we needed a 14-day profile to be able to offset to
                print a Monday-Monday graph.  This legacy code remains in the present application.
                SCHEDULE.length is the number of columns that the user inserts into col 13.  So if 135 is inserted, the SCHEDULE.length is 3, and we know that
                NDAYS is 3.  Next is to assign curr_day to the first day in the col13 string of numbers.  So if the inserted schedule is 135, curr_day is 1, if it is 246,
                 then curr_day is 2.  We then also set up an intervals matrix, which will be the length of the interdialytic intervals, starting with the lab day.  So if
                the schedule is 135, the interval matrix will be 2,2,3, since 2 is the number of days between the Monday and Wednesday dialysis session. On the other
                hand, if the LABDAY is friday, the schedule is still 1,3,5, but the interval matrix will be 3,2,2.  For 123456 with a Saturday -6- LABDAY, the interval
                matrix would be 2,1,1,1,1,1
                */

                if (QODMODE == 0) {

                    for (i = 1; i <= 14; i++)weekdays[i] = 0
                    NDAYS = schd.length;
                    S_NDAYS = NDAYS;
                    for (i = 0; i < NDAYS; i++) {
                        curr_day = schd[i]
                        weekdays[parseInt(curr_day)] = 1
                    }

                    for (i = 1; i <= 7; i++)weekdays[i + 7] = weekdays[i]

                    while (intervals.length > 0) {
                        intervals.pop();
                    }

                    for (j = 1; j <= 14; j++) {
                        if (LABDAY == "Mon") day_start = 1
                        if (LABDAY == "Tues") day_start = 2
                        if (LABDAY == "Wed") day_start = 3
                        if (LABDAY == "Thurs") day_start = 4
                        if (LABDAY == "Fri") day_start = 5
                        if (LABDAY == "Sat") day_start = 6
                        if (LABDAY == "Sun") day_start = 7
                    }

                    for (kk = 1; kk <= NDAYS; kk++) {
                        var nr_days = 1
                        for (i = day_start + 1; i <= 14; i++) {
                            if (weekdays[i] == 1) { day_start = i; break }
                            else nr_days++
                        }
                        intervals[kk] = nr_days
                    }




                    S_SCHEDULE = ""
                    if (weekdays[1] == 1) S_SCHEDULE += "Mon, "
                    if (weekdays[2] == 1) S_SCHEDULE += "Tues, "
                    if (weekdays[3] == 1) S_SCHEDULE += "Wed, "
                    if (weekdays[4] == 1) S_SCHEDULE += "Thurs, "
                    if (weekdays[5] == 1) S_SCHEDULE += "Fri, "
                    if (weekdays[6] == 1) S_SCHEDULE += "Sat, "
                    if (weekdays[7] == 1) S_SCHEDULE += "Sun, "

                } // end if QODMODE=0

                if (QODMODE == 1) {
                    intervals[1] = 2
                    intervals[2] = 2
                    intervals[3] = 2
                    S_SCHEDULE = "Every other day"
                }


                /* check duration of urine collection period to make sure it does not exceed period of interdialytic
                interval prior to labday dialysis. */
                if (KRUPS == 999) {
                    if (((intervals[NDAYS] * 1440) - TDD) < (UDUR + TIMETOPRE)) {
                        curr_row += "Urinary collection period exceeds length of interdialytic interval before LABDAY";
                        batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                        continue
                    }
                }


                /* END SECTION I:  SET UP SCHEDULE AND INTERVAL VARS -------------------------------------------*/








                /* BEGIN SECTION K:  SINGLE-POOL INTERMEDIATE EQUATIONS --------------------------------*/
                /*
                These are simply some intermediate variables for the variable volume single-pool equations.
                */

                DW1 = (0 - 1) * (WEIGHTLOSS * 1000) / TDD;
                CA = C2 * (KRU + KTOT_LABDAY + DW1);
                CB = C1 * (KRU + KTOT_LABDAY + DW1);
                CD = -DW1 / (KRU + KTOT_LABDAY + DW1);
                ICOUNT = 0;

                if (DBG == 1) {
                    dbgWindow.document.write("ICOUNT= " + ICOUNT.toString() + "<br>")
                    dbgWindow.document.write("CA= " + CA.toString() + " CB = " + CB.toString() + "<br>")
                    dbgWindow.document.write("CD= " + CD.toString() + " DW1 = " + DW1.toString() + "<br>")
                    dbgWindow.document.write("KRU= " + KRU.toString() + " KTOT_LABDAY = " + KTOT_LABDAY.toString() + "<br>")
                }  // end if

                /* END SECTION K:  SINGLE-POOL INTERMEDIATE EQUATIONS --------------------------------*/




                /* BEGIN SECTION M:  WEEKLY UREA PROJECTION USING SINGLE-POOL MODELING --------------------------------*/
                /*
                So the for loop begins by calculating VPOST based on the exact solution of the 1-pool variable volume equations.
                It then computes the CPOST for each downstroke and upstroke of the weekly BUN profile.  Then CPRE one week later is compared to
                C1, and if not correct, G is adjusted, and then VPOST is recalculated, and then the weekly BUN profile runs again.

                ICOUNT monitors the number of loops it takes to converge and accept a value for G and breaks if it takes more than 200 (very rare).
                The principle of the loop is this:  G is estimated at 2, the weekly BUN profile is generated, and then 7 days
                later, the projected predialysis value at the end of the week (C) is compared with the measured value (C1).
                If projected C is too low, G is augmented and the projection is repeated.  If
                projected C is too high, G is reduced, and the projection is repeated.

                There was a lot of difficulty in
                specifying the optimum method of incrementing or reducing G based on the ratio of projected to measured C1
                with differing types of dialysis schedules.  A simple ratio-based method caused crashes with long dialysis
                sessions, and many other problems were encountered.   We also used estimates of KtV and reduced the precision
                of matching C vs. C1 when estimated KTV was very high (greater than 2.5) or KRU was very high to limit the risk
                of oscillation. Note that VPOST is recomputed at the beginning of the main for loop after each change to G.
                G affects the value for VPOST so after adjusting G, one must recalculate V.
                */


                // Additional traps for the loops
                KTVDAUG = -Math.log(POSTBUN / PREBUN)
                KTVEST = KTVDAUG
                ADJ = 0
                AJDOLD = 0
                GBREAK = 0


                for (; ;) {
                    var Epsilon = 1.e-07
                    Z = Math.pow(Math.max((CA - G), Epsilon) / (CB - G), CD);

                    /*    Z = Math.pow((CA - G)/(CB - G),CD);  was the original equation.  But CA approached G in some cases and the
                    program would blow up.  So we did the epsilon thing. */

                    VPOST = DW1 * TDD / (Z - 1.0) + DW1 * TDD;

                    if (DBG == 1) {
                        dbgWindow.document.write("ICOUNT= " + ICOUNT.toString() + "<br>")
                        dbgWindow.document.write("<br>" + "Z= " + Z.toString() + " VPOST = " + VPOST.toString() + "<br>")
                        dbgWindow.document.write("<br>" + "CA= " + CA.toString() + " G = " + G.toString() + "<br>")
                        dbgWindow.document.write("<br>" + "CB= " + CB.toString() + " CD = " + CD.toString() + "<br>")
                        dbgWindow.document.write("<br>" + "DW1= " + DW1.toString() + " TDD = " + TDD.toString() + "<br>" + "<br>")
                    }


                    /*
                    initializing C as C1, the predialysis BUN on the lab day.  DV is the rate of fluid accumulation, and is
                    calculated as the weight loss of the lab day dialysis divided by the length of the interdialytic interval
                    preceding the modeled dialysis, to give a net fluid accumulation rate in ml/min.  We define SCPRE as single-pool CPRE
                    to avoid confusion with the double-pool code.
                    */

                    C = C1;
                    SCPRE[1] = C
                    DV = (WEIGHTLOSS * 1000) / (intervals[NDAYS] * 1440.0 - TDD);


                    /*
                    There are NDAYS number of teeth in the weekly BUN profile, where NDAYS is the number of treatments per week.
                    During each downtooth, DW is simply weightloss for the first downtooth, or the amount of fluid accumulated
                    during the interdialytic interval for each subsequent downtooth.  So we fix VPOST, and V0 is computed based on the
                    amount of fluid accumulated during each session.
                    */

                    for (i = 1; i <= NDAYS; i++) {
                        if (i == 1) {
                            DW = (0 - 1) * (WEIGHTLOSS * 1000) / TDD;
                            V0 = VPOST + WEIGHTLOSS * 1000;
                            VPOST_I[i] = VPOST
                        } else {
                            DW = -DV * (intervals[i - 1] * 1440.0 - TDD) / TDD;
                            V0 = VPOST - DW * TDD;
                            VPOST_I[i] = VPOST
                        }


                        /*
                        So this is a downtooth.  TDD is the dialysis session length, K is the Kru plus the Kdif plus the clearance
                        due to UF which changes, since the amount of fluid accumulated during the previous interdialytic interval
                        is variable.  And now we simply solve for C at the end of the downtooth.  The equations simply keep a running tab of C.
                        */
                        T = TDD;
                        //        K = KRU + KDIF - DW * (1.0 - (KDIF / (0.894*QBC)));


                        KCONVECT_EUDIAL = (QBW - KDIF) / QBW * ((0 - 1) * DW + HDFPREDIL + HDFPOSTDIL);
                        KTOT_HDF_EUDIAL = (KDIF + KCONVECT_EUDIAL) * DILUTION_FACTOR;
                        KTOT = KTOT_HDF_EUDIAL;



                        K = KRU + KTOT;

                        VF = (V0 + DW * T) / V0;
                        EXPN = -(K + DW) / DW;
                        C = C * Math.pow(VF, EXPN) + (G / (K + DW)) * (1.0 - Math.pow(VF, EXPN));

                        /*
                        Now we calculate the concentration for the subsequent uptooth.  K is now Kru only, and the volume change is
                        the net rate of fluid accumulation as calculated above.
                        */

                        DW = DV;
                        T = intervals[i] * 1440.0 - T;
                        K = KRU;
                        V0 = VPOST;
                        VF = (V0 + DW * T) / V0;
                        EXPN = -(K + DW) / DW;
                        C = C * Math.pow(VF, EXPN) + (G / (K + DW)) * (1.0 - Math.pow(VF, EXPN));


                        JJ = i + 1
                        SCPRE[JJ] = C
                    }

                    ICOUNT = ICOUNT + 1;

                    if (ICOUNT == 200) {
                        //alert("Too many iterations, perhaps you entered invalid values?");

                        alert("Too many iterations in loop1, perhaps you entered invalid values?" + " PATIENT_ID = " + ID_PATIENT);
                        break;
                    }

                    //alert(TOOMANYI);

                    /*
                    Now we have completed NDAYS downteeth/upteeth, and we are back at the beginning of the week, at the start
                    of the labday dialysis session.  So we compare C with C1, the measured predialysis value, and adjust G accordingly.
                    */


                    abs_val = (C - C1) / C1;
                    if (abs_val < 0.0) {
                        abs_val = -abs_val;
                    }

                    FractionalErr = abs_val;
                    //  GMATCH softens the correcton in G based on C1/C for long sessions

                    if (TDD > 300) {
                        gmatch = 0.4
                    } else { gmatch = 1 }

                    GOLD1P = G

                    ADJOLD = ADJ
                    if (KTVEST > 2.5 && C > C1 && ICOUNT > 1 || KRU > 5 && ICOUNT > 1 && C > C1) {
                        ADJ = -1
                        G = G - 0.01
                    }

                    if (KTVEST > 2.5 && C < C1 && ICOUNT > 1 || KRU > 5 && ICOUNT > 1 && C < C1) {
                        ADJ = 1
                        ADJPROD = ADJ * ADJOLD
                        if (FractionalErr > 0.20 && ADJPROD >= 0) {
                            GADJ = PREBUN / 80
                        } else {
                            GADJ = 0.03
                        }
                        if (ADJPROD < 0) GADJ = 0.005
                        G = G + GADJ
                    }

                    if (KTVEST <= 2.5 || ICOUNT == 1) { G = G * Math.pow(C1 / C, gmatch) }

                    if (DBG == 1) {
                        dbgWindow.document.write("ICOUNT= " + ICOUNT.toString() + "<br>")
                        dbgWindow.document.write("KTVEST= " + KTVEST.toString() + "<br>")
                        dbgWindow.document.write("KTVDAUG= " + KTVDAUG.toString() + "<br>")
                        dbgWindow.document.write("C1= " + C1.toString() + " C = " + C.toString() + "<br>")
                        dbgWindow.document.write("GOLD1P = " + GOLD1P.toString() + "<br>")
                        dbgWindow.document.write("GNEW = " + G.toString() + " -- " + ICOUNT.toString() + "<br>")
                        dbgWindow.document.write("ADJ = " + ADJ.toString() + " -- " + ICOUNT.toString() + "<br>")
                        dbgWindow.document.write("Abs_valC-C1overC1 = " + abs_val.toString() + "<br>")
                        dbgWindow.document.write("FractionalErr = " + FractionalErr.toString() + "<br>")
                    }
                    GTARGET = 0.005
                    if (KTVEST > 2.5 || KRU > 5) GTARGET = 0.01
                    if (FractionalErr <= GTARGET) break
                } // for loop close

                /* END SECTION M:  WEEKLY UREA PROJECTION USING SINGLE-POOL MODELING --------------------------------*/








                /* BEGIN SECTION N:  PRELIMINARY SINGLE-POOL OUTPUTS ------------------------------------*/
                /*
                These will be accurate when KRU is prespecified, but when KRU is calculated, the correct serum value of
                BUN during the collection period is not known, so this had be estimated.  This means that the weekly BUN
                profile is only an estimate.  For a more exact single-pool solution, the single-pool loops will be run
                one more time after the two-pool calculations, at which time we will have a better estimate of the
                actual KRU.  G1P and V1P are now defined as G and V values that have been output by the loop in section M
                V1PL is simply V1P in liters.  Single-pool KtV can now be computed.
                */


                G1P = G;
                V1P = VPOST

                V1PL = V1P / 1000
                KTV1PA = KTOT_LABDAY * TDD / V1P;
                PCRN1P = 5.423 * G1P / V1PL + 0.168;

                if (KTV1PA >= 8.0) {
                    curr_row += "spKt/V is too high; check your postBUN; spKt/V = " + KTV1PA.toFixed(2).toString();
                    batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                    continue
                }

                if (DBG == 1) {
                    dbgWindow.document.write("<br>" + "you made it up to line 540." + "<br>")
                }
                /* END SECTION N:  PRELIMINARY SINGLE-POOL OUTPUTS  ------------------------------------*/



                KOA_VITRO_UREA = KOA_init
                clean_arrays()




                /* BEGIN SECTION O:  TWO-POOL SEGMENT KRU VARS ------------------------------------*/
                /*
                These are initializing variables for the calculation of the average BUN profile during the
                urine collection period.  They are used only when urine collection vars in cols 26 to 29 are reported.
                */


                var UUNMG = UVOL * UUNCONC / 100
                var TACBUN_COL = 0.90 * (PREBUN / 93)
                var KRUMEST = UUNMG / (TACBUN_COL * UDUR)
                var USTART = WEEKLENGTH - TIMETOPRE - UDUR
                var UEND = WEEKLENGTH - TIMETOPRE



                if (DBG == 1) {
                    dbgWindow.document.write("USTART = " + USTART.toString() + "<br>")
                    dbgWindow.document.write("UEND = " + UEND.toString() + "<br>")
                }

                if (KRUMEST < 0 || KRUMEST > 15) {
                    var KRUMEST = 0

                    alert("Urinary collection data error - Kru > 15" + " PATIENT_ID = " + ID_PATIENT); return
                }

                if (KRUPS == 999) {
                    KRU = KRUMEST
                    NEWKRU = KRUMEST
                } else {
                    KRU = KRUPS
                    NEWKRU = KRUPS
                }

                /* END SECTION O:  TWO-POOL SEGMENT KRU VARS ------------------------------------*/





                /* BEGIN SECTION R:  TWO-POOL SEGMENT VARIABLE INITIALIZATION ------------------------------------*/

                var C1 = PREBUN / 93.
                var C2 = POSTBUN / 93.
                G = G1P

                if (DBG == 1) {
                    dbgWindow.document.write("weekdays[1] = " + weekdays[1].toString() + "<br>")
                    dbgWindow.document.write("weekdays[2] = " + weekdays[2].toString() + "<br>")
                    dbgWindow.document.write("weekdays[3] = " + weekdays[3].toString() + "<br>")
                    dbgWindow.document.write("weekdays[4] = " + weekdays[4].toString() + "<br>")
                    dbgWindow.document.write("weekdays[5] = " + weekdays[5].toString() + "<br>")
                    dbgWindow.document.write("weekdays[6] = " + weekdays[6].toString() + "<br>")
                    dbgWindow.document.write("weekdays[7] = " + weekdays[7].toString() + "<br>")
                }

                if (DBG == 1) {
                    dbgWindow.document.write("NDAYS = " + NDAYS.toString() + "<br>")
                    dbgWindow.document.write("nr_days = " + nr_days.toString() + "<br>")
                    dbgWindow.document.write("day_start = " + day_start.toString() + "<br>")
                }

                /*
                G2P (now G again, for the purposes of the loop) is simply initialized as 0.95 x G1P.  Next, the Daugirdas-Smye
                approach is used to estimate V2P_est from V1P and the reatio of the equilibrated URR to the single-pool URR.  The
                equilibrated URR is calculated from the equilibrated KTV, which is estimated using the Tattersall equation with a
                time constant of 30.7 minutes (TATC), as derived from analysis of the HEMO patients.
                */

                G = 0.95 * G1P

                /*
                Here we compute from the V1P an extimated 2-pool V.  This is done using the approach described by Daugirdas
                and Smye, which requires C0, Ct, and Ceq.  We calculate a ratio of the single-pool Kt/V to the simple log
                of C0/Ct, and then assume that this ratio is the same as that between eqKt/V and C0/Ceq.  We know eqKt/V from
                Tattersall, and hence can get an estimate of Ceq.  So V2PL_est is the estimated 2-pool V in liters using this
                approach.  We then divide by 3 to get an initial estimate for the postdialysis 2-pool extracellular volume, or
                Vepost.  Now we are back to ml.
                */

                KTVEQ = KTV1PA * (TDD / (TDD + TATC));
                AFACTOR = KTV1PA / (Math.log(PREBUN / POSTBUN));
                LOGPOSTEQ = Math.log(PREBUN) - KTVEQ / AFACTOR;
                POSTEQ = Math.exp(LOGPOSTEQ);
                FDP1 = POSTBUN / POSTEQ;
                VRATIO1 = Math.log(FDP1 * PREBUN / POSTBUN) / (FDP1 * Math.log(PREBUN / POSTBUN));
                V2PL_est = V1PL / VRATIO1;
                V2P_est = 1000 * V2PL_est;
                TATEKTV307 = KTVEQ
                var Vepost = V2P_est / 3.    // suppose Vi=2*Ve



                /* In volume input mode the Vpost is simply input into the KOA column, so this overrides the estimated Vepost
                computed from the 1-pool V
                */

                if (INPUT_MODE == 998) Vepost = (MULTIPURPOSE * 1000) / 3
                if (INPUT_MODE == 996) Vepost = (EXTRA1 * 1000) / 3



                /* Some legacy code, where we allowed Kc to be set by the user.  If 999, Kc is 16 x Vpost in L.  In this version
                of the code, there is no input column for Kc, and Kc is fixed at 16 x Vpost.
                */

                Kc = Vepost * 3 * 16 / 1000


                V0_init = Vepost


                /*
                gmatch is an exponent that alters the conversion factor for G in the loops for long dialyses or when estimated KTV is high.
                */

                if (TDD > 300) gmatch = 0.4
                else gmatch = 1.
                if (KTVEST > 2.5) gmatch = gmatch * 0.5
                intervals[0] = 0

                if (DBG == 1) {
                    dbgWindow.document.write("<br>" + "Begin 2-Pool Loop" + "<br>")
                    dbgWindow.document.write("Initial 2-pool G estimate, 95 percent of single-pool = " + G.toString() + "<br>")
                    dbgWindow.document.write("Ve_post initial estimate, one-third of DaugSmye 2-pool post = " + Vepost.toString() + "<br>")
                    dbgWindow.document.write("Kc initial estimate, KCMULTI x 0.003 x Ve_post estimate = " + Kc.toString() + "<br>" + "<br>")
                    for (i = 1; i <= NDAYS; i++) {
                        dbgWindow.document.write("intervals(i) = " + intervals[i].toString() + i.toString() + "<br>")
                    } // end for
                } // end DBG



                /*
                Initializing the integration interval at 1 minute, which is what it will be for the V-loop, and the
                fluid accumulation rate is computed as in the 1-pool code as fluid removed during dialysis divided by
                the length of the preceding interdialytic interval.  Vi is set as twice the initial estimate of Ve.
                */

                dt_init = 1.;
                DR = QF * TDD / (intervals[NDAYS] * 1440 - TDD)
                Vi = 2 * Vepost


                /*
                FOR2PLOOP is an internal variable that counts the number of loops in the 2-pool code.  It is similar
                to ICOUNT, which counts the number of loops in the 1-pool code.  Both are accessible via debug.
                */

                FOR2PLOOP = 0


                /* Note that CiCe ratio initially is 1.0, but then the next time this loop runs, we no longer set Ci (intracellular)
                equal to extracellular, but compute the ratio of intracellular to extracellular concentration predialysis.  This was
                actually an important factor that allowed the solution to converge. When the session length is very long, or when Kc
                is low, the CiCeration significantly departs from 1.0.
                */

                var CiCeRatio = 1.0
                var Ce = C1
                var Ci = C1 * CiCeRatio
                var Ce_LDAY = C1
                var Ci_LDAY = C1 * CiCeRatio

                var Cepre = C1
                var Cipre = Cepre * CiCeRatio

                /* in rows where KRUPS=999 and KRU must be calculated, KRU is not exactly known at the end of the 1-pool loop,
                since the TAC_BUN during the collection period is not exactly known.  Now in the 2-pool code, a more exact Kru
                is is solved for in an iterative fashion. */

                var KRU = NEWKRU


                /* END SECTION R:  TWO-POOL SEGMENT VARIABLE INITIALIZATION ------------------------------------*/







                /* BEGIN SECTION S:  TWO-POOL SEGMENT: FOR LOOP TO ADJUST Ve (forn7) ------------------------------------*/

                /*
                These nested for loops are complicated.  Loop forn7 is the weekly BUN profile.
                It first runs forn8 and forn9, which are used to adjust either Ve or Kd based on matching Cepost with C2
                on the labday dialysis session.  And then once Ve is determined, it uses forn10 to compute the weekly BUN
                profile.  Note that forn8 and 9 are run after each resetting of G, since G will affect Vepost, and also,
                Vepost will affect Kc.  Also, when Kru is being measured, each run of forn7 comes up with a more correct
                value for Kru, which then also affects Vepost.

                Note that the measured C1 value corresponds to Ce, and then the
                Ci value depends on the ratio of Ce to Ci computed at the end of the week.
                */


                /*
                These are some vars for variable integration interval in the labday integration (forn9 loop).  They are initialized
                here so that they need be calculated only once. If TDD less than 80 min, we leave dt at 1 min.  If longer, then for the first
                50 min, we do a 1 min integration, and then jump to 10 min.  But TDD is not always divisible by 10, so we check the remainder,
                and then go back to 1 min intervals.  We sum these to compute the number of time steps in the integration.  In the main
                loop, though, we use a different set of time controls, since there we also need to specify each time point in the array for
                later calculation of Cw and Concentration.
                */


                var remainder = TDD % 10
                var bigsteps = (TDD - 50 - remainder) / 10
                var bigsteps = parseInt(bigsteps)

                if (TDD <= 80) {
                    var Nr_time_steps_adjustV = TDD
                } else {
                    var Nr_time_steps_adjustV = remainder + 50 + bigsteps
                }



                for (; ;) // start forn7
                {
                    TB = 0.
                    KTOT = KTOT_LABDAY
                    T = 0.
                    var Ce = C1
                    var Ci = C1 * CiCeRatio
                    var Cepre_start = C1
                    var Cipre_start = Ci
                    var KRU = NEWKRU

                    if (DBG == 1) {
                        dbgWindow.document.write("Ce_start_GETCALC = " + Ce.toString() + "<br>")
                        dbgWindow.document.write("Ci_start_GETCALC = " + Ci.toString() + "<br>")
                    }

                    iter_num = 0

                    /*
                    SECTION S.1: START TWO-POOL SEGMENT labday intradialysis loop that adjusts Ve (or Kd when in V-input mode-998) (forn8).
                    */

                    /*
                    This basically is rerun at the beginning of each week, after a new value of
                    G has been set.  It inputs clearance as KTOT_LABDAY, the Qf on LABDAY,
                    and the Vepre as the Vepost + fluid removed during the labday dialysis session.
                    It also sets the number of time steps as TDD/dt, and dt is set at dt_init, and dt_init has been set a 1 minute previously in Section R.
                    The integration interval is fixed at 1 minute for this part of the loop, since most dialysis sessions are fairly short,
                    and this is an intradialysis integration loop only.
                    */

                    TACUDUR = 0;
                    TACBUN_SUM = 0;

                    for (; ;)  // start forn8 (labday intradialysis loop to adjust Ve)
                    {
                        var Ce_LDAY = C1
                        var Ci_LDAY = C1 * CiCeRatio


                        if (DBG == 1) {
                            dbgWindow.document.write("Ce_LDAY = " + Ce_LDAY.toString() + "<br>")
                            dbgWindow.document.write("Ci_LDAY = " + Ci_LDAY.toString() + "<br>")
                            dbgWindow.document.write("G = " + G.toString() + "<br>")
                            dbgWindow.document.write("KTOT_LABDAY = " + KTOT_LABDAY.toString() + "<br>")
                        }
                        dt = dt_init
                        KTOT = KTOT_LABDAY
                        Qff = -QF
                        Vepre = Vepost - Qff * TDD
                        VV_LDAY = Vepre
                        QF_LABDAY = Qff


                        /* START SECTION S.2: TWO-POOL SEGMENT GETV:  RUNGE-KUTTA (forn9)----------------------------- */

                        /* Here we use the basic Runge-Kutta integration steps to compute Ce_LDAY, Ci_LDAY, and VV_LDAY.  A simple
                        intradialysis integration only, length TDD, dt is fixed at 1-minute intervals for TDD less than 80, and otherwise
                        goes at 1min intervals for the first 50 min then at 10min intervals until the end of dialysis, except if there
                        is a remainder, that is, if TDD is not divisible by 10, it goes back to 1min intervals for the remainder.
                        */
                        for (jj = 1; jj <= Nr_time_steps_adjustV; jj++) //forn9(GETV_RK)
                        {

                            if (jj <= 50) dt = 1;
                            if (50 < jj && jj <= (50 + bigsteps)) dt = 10;
                            if ((50 + bigsteps) < jj) dt = 1;
                            if (TDD <= 80) dt = 1;


                            rkk[0] = dt * Qff;
                            rkk[1] = dt / VV_LDAY * (G - Kc * (Ce_LDAY - Ci_LDAY) - Ce_LDAY * (KTOT + KRU) - Ce_LDAY * Qff)
                            rkk[2] = dt / Vi * (Kc * (Ce_LDAY - Ci_LDAY))
                            VV1_LDAY = VV_LDAY + 1. / 2. * rkk[0]
                            Ce_LDAY1 = Ce_LDAY + 1. / 2. * rkk[1]
                            Ci_LDAY1 = Ci_LDAY + 1. / 2. * rkk[2]
                            rkk2[0] = dt * Qff;
                            rkk2[1] = dt / VV1_LDAY * (G - Kc * (Ce_LDAY1 - Ci_LDAY1) - Ce_LDAY1 * (KTOT + KRU) - Ce_LDAY1 * Qff)
                            rkk2[2] = dt / Vi * (Kc * (Ce_LDAY1 - Ci_LDAY1))
                            VV2_LDAY = VV_LDAY + 1. / 2. * rkk2[0]
                            Ce_LDAY2 = Ce_LDAY + 1. / 2. * rkk2[1]
                            Ci_LDAY2 = Ci_LDAY + 1. / 2. * rkk2[2]
                            rkk3[0] = dt * Qff;
                            rkk3[1] = dt / VV2_LDAY * (G - Kc * (Ce_LDAY2 - Ci_LDAY2) - Ce_LDAY2 * (KTOT + KRU) - Ce_LDAY2 * Qff)
                            rkk3[2] = dt / Vi * (Kc * (Ce_LDAY2 - Ci_LDAY2))
                            VV3_LDAY = VV_LDAY + rkk3[0]
                            Ce_LDAY3 = Ce_LDAY + rkk3[1]
                            Ci_LDAY3 = Ci_LDAY + rkk3[2]
                            rkk4[0] = dt * Qff;
                            rkk4[1] = dt / VV3_LDAY * (G - Kc * (Ce_LDAY3 - Ci_LDAY3) - Ce_LDAY3 * (KTOT + KRU) - Ce_LDAY3 * Qff)
                            rkk4[2] = dt / Vi * (Kc * (Ce_LDAY3 - Ci_LDAY3))
                            VV_LDAY = VV_LDAY + 1. / 6. * (rkk[0] + 2 * rkk2[0] + 2 * rkk3[0] + rkk4[0])
                            Ce_LDAY = Ce_LDAY + 1. / 6. * (rkk[1] + 2 * rkk2[1] + 2 * rkk3[1] + rkk4[1])
                            Ci_LDAY = Ci_LDAY + 1. / 6. * (rkk[2] + 2 * rkk2[2] + 2 * rkk3[2] + rkk4[2])

                        } // end forn9(here we end the Runge-Kutta integration and now we have an estimate of Cepost)



                        /* END SECTION S.2: TWO-POOL SEGMENT GETV:  RUNGE-KUTTA (forn9)----------------------------- */


                        /* In this lab-day dialysis loop, now that we have a value for Cepost, we compare modeled Ce post
                        with the postdialysis result to compute a fractional
                        error in Ce post vs. C2.  If not dead on, we adjust V when in standard mode, or we adjust Kd when in V input (INPUT_MODE=998) mode.
                        So here we continue on with the forn8 loop...
                        */

                        fract_errorV = Math.abs(Ce_LDAY - C2) / C2;
                        fract_errorK2PFROMV = Math.abs(Ce_LDAY - C2) / C2;

                        if (DBG == 1) {
                            dbgWindow.document.write("Calculated Ci_post = " + Ci_LDAY.toString() + "<br>")
                            dbgWindow.document.write("Calculated Ce_post = " + Ce_LDAY.toString() + "<br>")
                            dbgWindow.document.write("KTOT_LABDAY = " + KTOT_LABDAY.toString() + "<br>")
                            dbgWindow.document.write("VV_LDAY = " + VV_LDAY.toString() + "<br>")
                        }
                        /*
                        Stop the loop once fractional errors become small or the loop goes 400 times
                        */

                        if (INPUT_MODE == 996) {

                            CONVECTION = (HDFPREDIL + HDFPOSTDIL - Qff);
                            KDIF = (KTOT - DILUTION_FACTOR * CONVECTION) / (DILUTION_FACTOR - DILUTION_FACTOR * CONVECTION / QBW);



                            break;
                        }


                        if (INPUT_MODE == 998) {
                            if (fract_errorK2PFROMV <= 0.0001 || iter_num >= 100) {

                                break
                            }
                        }


                        if (fract_errorV <= 0.0001 || iter_num >= 100) break


                        /*
                        Here if in V-input (INPUT_MODE=998) mode, we adjust KDIF and KTOT_LABDAY based on fractional error of Cepost.
                        */

                        if (INPUT_MODE == 998) {
                            VITERATIONFACTOR = 0.6
                            if (URRP_init > 80) VITERATIONFACTOR = 0.2
                            if (Ce_LDAY < C2) {
                                KTOT_LABDAY = KTOT_LABDAY * (1. - VITERATIONFACTOR * fract_errorK2PFROMV)
                                KTOT = KTOT_LABDAY
                            } else {
                                KTOT_LABDAY = KTOT_LABDAY * 1 / (1. - VITERATIONFACTOR * fract_errorK2PFROMV)
                                KTOT = KTOT_LABDAY
                            }

                            CONVECTION = (HDFPREDIL + HDFPOSTDIL + QF);
                            KDIF = (KTOT_LABDAY - DILUTION_FACTOR * CONVECTION) / (DILUTION_FACTOR - DILUTION_FACTOR * CONVECTION / QBW);


                        } else {

                            /*
                            Or, if not in V-input mode, we adjust V based on fractional error of Cepost.
                            */

                            if (Ce_LDAY > C2) {
                                Vepost = Vepost * (1. - fract_errorV)
                            } else {
                                Vepost = Vepost * 1 / (1. - fract_errorV)
                            }
                        }

                        /*
                        Now we also need to reset Vi.
                        */
                        Vi = 2 * Vepost

                        /*
                        COMMENT on Kc:  Since Kc is a function of Vepost, it, too, must be reset after each resetting of Ve_post, unless
                        the value of Kc has been fixed (an option deactivated in the present code).
                        */


                        //begin code added regarding Kc

                        Kc = Vepost * 3 * 16 / 1000

                        // end code added regarding Kc

                        if (DBG == 1) {
                            dbgWindow.document.write("Measured Ce_post = " + C2.toString() + "<br>")
                            dbgWindow.document.write("fract_error in Ce_post = " + fract_errorV.toString() + "<br>")
                            dbgWindow.document.write("<br>" + "Ve_post new = " + Vepost.toString() + "<br>")
                            dbgWindow.document.write("Kc new = " + Kc.toString() + "<br>")
                        }
                        iter_num++

                    } // end forn8(adjust labday Vepost or Kd when in 998 mode)

                    if (DBG == 1) {
                        dbgWindow.document.write("<br>" + "Ce_post has been matched. Ve_post accepted" + "<br>" + "<br>")
                    }


                    /*
                    SECTION S.1: END TWO-POOL SEGMENT labday intradialysis loop that adjusts Ve (or Kd when in V-input mode-998) (forn8).
                    */





                    /*
                    Now that Ve_post has been readjusted after the change in G2P, the program goes on to run forn10, which along with forn8 and 9 nests in forn7,
                    to generate the weekly BUN profile.  So we go back to the LABDAY dialysis session and reset Ce to C1, and C1 to C1 times the
                    CeCe ratio, which is determined at the very end of the week.
                    */

                    //- this resets the Ce to C1 for each loop.

                    var Ce = C1
                    var Ci = C1 * CiCeRatio

                    /* BEGIN SECTION T: TWO-POOL SEGMENT:  WEEKLY BUN PROJECTION (forn10 CALC_DOWNUP)  -------------------*/
                    /*
                    Here we set up the system of accounting for time during the weekly BUN projection.  TB is the beginning time.
                    This was initialized to zero at the start of SECTION S. So in the first DOWNUP loop, TA is TB.  TID is the time in
                    dialysis.  TID_ROUND is a rounding variable.  We are looking for the nearest time to TID that is a multiple of 10.
                    This is used to figure out when to change the integration interval dt from 1 minute to 10 minutes (which is done to
                    speed the process).
                    */

                    var kkk = 1
                    for (i = 1; i <= NDAYS; i++) //forn10(CALC_DOWNUP)
                    {
                        TA = TB
                        TID = TA + TDD
                        TID_ROUND = TID;
                        for (; ;) {
                            if (TID_ROUND % 10 == 0) break
                            else
                                TID_ROUND++
                        }
                        TB = intervals[i] * 1440. + TA
                        if (i == 1) {
                            DW = WEIGHTLOSS * 1000;

                            Vestart = Vepost + DW;


                            if (DBG == 1) {
                                dbgWindow.document.write("Dialysis session no.  =" + i.toString() + ", Vestart = " + Vestart.toString() + "<br>")
                                dbgWindow.document.write("DW = " + DW.toString() + "<br>")
                                dbgWindow.document.write("Days before this dialysis = " + intervals[NDAYS].toString() + "<br>")
                                dbgWindow.document.write("Days before next dialysis = " + intervals[i].toString() + "<br>")
                                dbgWindow.document.write("G = " + G.toString() + "<br>")
                            }

                        } else {
                            DW = DR * (intervals[i - 1] * 1440.0 - TDD);
                            Vestart = Vepost + DW
                        }

                        if (DBG == 1) {
                            dbgWindow.document.write("Dialysis session no. = " + i.toString() + ", Vestart = " + Vestart.toString() + "<br>")
                            dbgWindow.document.write("DW = " + DW.toString() + "<br>")
                            dbgWindow.document.write("Days before this dialysis = " + intervals[i - 1].toString() + "<br>")
                            dbgWindow.document.write("Days before next dialysis = " + intervals[i].toString() + "<br>")
                            dbgWindow.document.write("G = " + G.toString() + "<br>")
                        }

                        /* BEGIN SECTION T.1: TWO-POOL SEGMENT:  WEEKLY BUN PROJECTION (forn11 CALC_DOWNUP RUNGE-KUTTA)  ---------------------------------*/

                        /*
                        Here we are actually doing the integration for each DOWNUP step during the week.  This is done after a similar integration
                        was done for the LABDAY dialysis, which is done to recompute Vepost.  So now this is the code analogous to GETC in the one-pool
                        code, to determine the matrix of values for Ce, Ci, and Ve during the entire week.
                        */

                        /*
                        COMMENTS REGARDING DT BEING 1 vs. 10 minutes:
                        So with regard to the dt interval, if time is less than the first 50 minutes of the downtooth, starting with TA, the dt interval
                        is 1.  Otherwise it sets the dt interval to 10.  However, if the time is within 20 minutes of TID_round, which is the dialysis time
                        rounded up to the nearest interval divisible by 10, dt drops back to 1 minute.  Also, if the time is within 50 minutes AFTER TID_ROUND,
                        the dt interval stays at 1 min, and also drops back to 1 within 10 minutes of the end-time of the upstroke, TB minus 10 minutes
                        */

                        Nr_time_steps = parseInt((TB - TA) / dt)

                        T = TA;
                        for (j = 1; ; j++) // forn11(CALC_DOWNUP_RK)
                        {
                            if ((T <= TA + 50) || (TID_ROUND - 20 <= T && T <= TID_ROUND + 50) || (TB - 10 <= T)) dt = 1.
                            else dt = 10.
                            T = T + dt
                            if (T > TB) break;

                            if (T > TID) {
                                KTOT = 0.
                                Qff = DR
                                Vestart = Vepost
                            }
                            else {
                                Qff = -DW / TDD;
                                //      KTOT=(1+Qff/(0.894*QB))*KDIF-Qff;

                                KCONVECT_EUDIAL = (QBW - KDIF) / QBW * ((0 - 1) * Qff + HDFPREDIL + HDFPOSTDIL);
                                KTOT_HDF_EUDIAL = (KDIF + KCONVECT_EUDIAL) * DILUTION_FACTOR;
                                KTOT_HDF = KTOT_HDF_EUDIAL;
                                KTOT = KTOT_HDF;


                                KTOT_LOOP = KTOT

                            }

                            if (j == 1) {
                                VV = Vestart
                            } else {
                                VV = VV
                            }

                            /*
                            Here we do the same Runge-Kutta integration for either the downtooth or the uptooth of each sawtooth.  Again, KTOT is set as
                            KDIF plus the convection component, the latter varying with each dialysis session, depending on the antecedent interdialytic interval.
                            */

                            rkk[0] = dt * Qff;
                            rkk[1] = dt / VV * (G - Kc * (Ce - Ci) - Ce * (KTOT + KRU) - Ce * Qff)
                            rkk[2] = dt / Vi * (Kc * (Ce - Ci))
                            VV1 = VV + 1. / 2. * rkk[0]
                            Ce1 = Ce + 1. / 2. * rkk[1]
                            Ci1 = Ci + 1. / 2. * rkk[2]
                            rkk2[0] = dt * Qff;
                            rkk2[1] = dt / VV1 * (G - Kc * (Ce1 - Ci1) - Ce1 * (KTOT + KRU) - Ce1 * Qff)
                            rkk2[2] = dt / Vi * (Kc * (Ce1 - Ci1))
                            VV2 = VV + 1. / 2. * rkk2[0]
                            Ce2 = Ce + 1. / 2. * rkk2[1]
                            Ci2 = Ci + 1. / 2. * rkk2[2]
                            rkk3[0] = dt * Qff;
                            rkk3[1] = dt / VV2 * (G - Kc * (Ce2 - Ci2) - Ce2 * (KTOT + KRU) - Ce2 * Qff)
                            rkk3[2] = dt / Vi * (Kc * (Ce2 - Ci2))
                            VV3 = VV + rkk3[0]
                            Ce3 = Ce + rkk3[1]
                            Ci3 = Ci + rkk3[2]
                            rkk4[0] = dt * Qff;
                            rkk4[1] = dt / VV3 * (G - Kc * (Ce3 - Ci3) - Ce3 * (KTOT + KRU) - Ce3 * Qff)
                            rkk4[2] = dt / Vi * (Kc * (Ce3 - Ci3))
                            VV = VV + 1. / 6. * (rkk[0] + 2 * rkk2[0] + 2 * rkk3[0] + rkk4[0])
                            Ce = Ce + 1. / 6. * (rkk[1] + 2 * rkk2[1] + 2 * rkk3[1] + rkk4[1])
                            Ci = Ci + 1. / 6. * (rkk[2] + 2 * rkk2[2] + 2 * rkk3[2] + rkk4[2])

                            //  dbgWindow.document.write("T = "+T.toString()+" i = "+i.toString()+"<br>")

                            /* DETERMINING CE AND CI AT THE START AND END OF THE URINE COLLECTION PERIOD ----------------- */
                            /*
                            This section is turned on only if input or prespecified Kru (KRUPS) is set at 999.  Then it
                            calculates the TACBUN during the collection period.   TACBUN_SUM is the running mean of the area of the slices, and TACUDUR is the running mean total width of the
                            sum of the slices.
                            */

                            if (KRUPS == 999) {
                                if (T >= (WEEKLENGTH - (intervals[NDAYS] * 1440 - TDD))) {

                                    if (T > USTART && T <= UEND) {
                                        SLICEWIDTH = 10;
                                        if (dt == 10 && T < (USTART + 10)) { SLICEWIDTH = T - USTART; }
                                        if (dt == 1) { SLICEWIDTH = 1; }
                                        TACBUN_SUM = TACBUN_SUM + Ce * SLICEWIDTH
                                        TACUDUR = TACUDUR + SLICEWIDTH
                                        LASTSLICE = 1
                                    }

                                    if (dt == 10 && T > UEND && LASTSLICE == 1) {
                                        SLICEWIDTH = 10 - T + UEND;
                                        TACBUN_SUM = TACBUN_SUM + Ce * SLICEWIDTH
                                        TACUDUR = TACUDUR + SLICEWIDTH
                                        LASTSLICE = 0
                                    } // end if T>UEND
                                } // end if T >= WEEKLENGTH...
                            } // end if KRUPS==999

                            /* COMMENTS RE Ce, Cw MATRIX -------------------*/
                            /* Here as integration progresses, we are storing values for Ce using a weekly time variable,
                            and computing Cw as the weighted mean of the Ce and Ci concentrations, depending on the values
                            for VV (which is Ve) and Vi at that time point. */

                            WEEK_TIME[kkk] = T
                            Concentration[kkk] = Ce
                            Cw[kkk] = (Ce * VV + Ci * Vi) / (Vi + VV)
                            kkk++


                        } // end forn11(CALC_DOWNUP_RK)

                        /* END SECTION T.1: TWO-POOL SEGMENT:  WEEKLY BUN PROJECTION (forn11 CALC_DOWNUP RUNGE-KUTTA)  -----*/

                        if (DBG == 1) {
                            dbgWindow.document.write("KDIF = " + KDIF.toString() + "<br>")
                            dbgWindow.document.write("KTOT_LOOP= " + KTOT_LOOP.toString() + "<br>")
                            dbgWindow.document.write("Ce_endforn11_DOWNUP = " + Ce.toString() + "<br>")
                            dbgWindow.document.write("Ci_endforn11_DOWNUP = " + Ci.toString() + "<br>")
                        }
                    } // end forn10 (CALC_DOWNUP)



                    /* END SECTION T: TWO-POOL SEGMENT:  WEEKLY BUN PROJECTION (forn10 CALC_DOWNUP)  -----------------*/

                    /* BEGIN SECTION U: RECOMPUTATION OF KRU FROM CUSTART AND CUEND  ------------------------------*/
                    /*
                    Because KRU will change the weekly urea profile, and the value for Kru depends on the concentration during the collection,
                    which is a function of the profile, this must be done iteratively. So at the end of the week, again, only activated if
                    KRUPS is 999, a new value for KRU is calculated.  This new value will be used at the start of the next weekly projection,
                    where we start with the GETV loop.
                    */

                    if (KRUPS == 999) {
                        var TACBUN_COL = TACBUN_SUM / TACUDUR;
                        var NEWKRU = UUNMG / (TACBUN_COL * UDUR)

                        if (DBG == 1) {
                            dbgWindow.document.write("NEWKRU = " + NEWKRU.toString() + "<br>")
                        }
                    } // end if KRUPS

                    /* END SECTION U: RECOMPUTATION OF KRU FROM CUSTART AND CUEND  ------------------------------*/

                    /*  Here we are resetting some values which will be used at the beginning of the next weekly projection */

                    Cepre_end = Ce
                    Cipre_end = Ci
                    VVpre_end = VV
                    CiCeRatio = Ci / Ce

                    if (DBG == 1) {
                        dbgWindow.document.write("<br>" + "Weight change prior to next week\'s index dialysis = " + DW.toString() + "<br>")
                        dbgWindow.document.write("Vestart for next week\'s index dialysis = " + VVpre_end.toString() + "<br>")
                        dbgWindow.document.write("CiCeRatio_endloop = " + CiCeRatio.toString() + "<br>")
                        dbgWindow.document.write("Estimated C_pre_i for next week\'s index dialysis = " + Cipre_end.toString() + "<br>")
                        dbgWindow.document.write("Estimated C_pre_e for next week\'s index dialysis = " + Cepre_end.toString() + "<br>")

                        /* TESTING Ce vs. C1 and RESETTING G AT THE END OF THE WEEK --------------- */

                    }

                    fract_error = Math.abs(Ce - C1) / Ce
                    if (fract_error <= 0.0001) break

                    /* Old G was defined to help debug.  Gmatch is the exponent which becomes less than 1.0 for long sessions or when
                    estimated KtV is high.  When estimated Ktv is high, and the percent change in G is less than half a percent, we
                    break the loop.  This is because the solution tended to oscillate at very high KTV levels and loop never converged.
                    */

                    OldG = G
                    G = G * Math.pow(C1 / Ce, gmatch)
                    PDIFG = 100 * (OldG - G) / OldG
                    if (KTVEST > 2.3 && Math.abs(PDIFG) < 0.5) break

                    FOR2PLOOP = FOR2PLOOP + 1
                    TACBUN_SUM = 0
                    TACUDUR = 0


                    if (DBG == 1) {
                        dbgWindow.document.write("Measured C_pre_e = " + C1.toString() + "<br>")
                        dbgWindow.document.write("fract_error in C_pre_e = " + fract_error.toString() + "<br>")
                        dbgWindow.document.write("<br>" + "Resetting G..." + "<br>")
                        dbgWindow.document.write("FOR2PLOOP " + FOR2PLOOP.toString() + "<br>")
                        dbgWindow.document.write("OldG was " + OldG.toString() + "<br>")
                        dbgWindow.document.write("G new = " + G.toString() + "<br>")
                    }

                } // end forn7(so here is the end of the main 2-pool loop, forn7, that nests forn8, 9 and 10)

                /* END SECTION S:  TWO-POOL SEGMENT: FOR LOOP FOR UREA WEEKLY PROJECTION (forn7) ------------------------------------*/








                /* BEGIN SECTION V: EXTRACT V and G-related TWO-POOL OUTPUTS  ------------------------------*/

                /*
                So now we rename the accepted value of G as G2P.  Vepost is the last accepted value of Ve that was reset towards the
                end of Section S.1.  So V2P is the sum of Vepost and Vi (which also is reset towards the end of Section S.1).  We now change
                V2P to V2PL and compute VRATDATA if anthropometric values were entered.
                */

                //---------------------- EXTRACT OUTPUTS

                NrTotalTimeSteps = kkk - 1
                G2P = G
                V2P = Vepost + Vi
                V2PL = V2P / 1000
                PCRN2P = 5.423 * G2P / V2PL + 0.168;

                if (ANTHRO == 'y') VRATDATA = V2PL / VANT

                /* END SECTION V: EXTRACT V and G-related TWO-POOL OUTPUTS  ------------------------------*/





                /* BEGIN SECTION W: COMPUTE TACe and TACw and PREBUNw values before each dialysis ------------------------------*/
                /*
                Now we compute the pre and postdialysis whole body values.  Cw at time zero is the predialysis whole body value, which is
                the weighted mean of Ci and Ce, when Ce is equal to C1.  Ci is simply C1 times the CiCeRatio.  The volume terms are simply Ve
                and Ve plus Vi at the start of diaysis.  Qf is negative here, so we are adding back the ultrafiltered volume. Then we run the whole
                week, remembering that time steps were altered to 1 and 10 min, computing the area under each curve using the trapezoidal rule.
                Because we varied the dt interval, it is a bit complicated to reconstruct the weekly profile, since we dont have values for
                every 1 minute.  This is done using an offset that counts the numbers of elements in the concentration array that was
                generated during operation of the forn10 loop.
                */

                //----------------------

                WEEK_TIME[0] = 0.
                Concentration[0] = C1

                Cw[0] = C1
                Cw[0] = (C1 * (Vepost - QF_LABDAY * TDD) + CiCeRatio * C1 * Vi) / (Vepost + Vi - QF_LABDAY * TDD)

                TACe = 0.
                TACw = 0.
                Offset = Concentration.length - 1

                for (i = 1; i <= NrTotalTimeSteps; i++) {
                    time = WEEK_TIME[i] - WEEK_TIME[i - 1]
                    TACe += (Concentration[i] + Concentration[i - 1]) * time / 2.
                    TACw += (Cw[i] + Cw[i - 1]) * time / 2.
                }
                TACe = TACe / WEEKLENGTH
                TACw = TACw / WEEKLENGTH


                for (i = 0; i <= NrTotalTimeSteps; i++) {
                    Concentration[i + Offset] = Concentration[i]
                    Concentration[i + 2 * Offset] = Concentration[i]

                    Cw[i + Offset] = Cw[i]
                    Cw[i + 2 * Offset] = Cw[i]


                    WEEK_TIME[i + Offset] = WEEK_TIME[i] + Offset
                    WEEK_TIME[i + 2 * Offset] = WEEK_TIME[i] + 2 * Offset

                }

                Concentration[Concentration.length - 1] = C1
                Cw[Concentration.length - 1] = Cw[0]

                CPRE[1] = C1
                CPREw[1] = (C1 * (Vepost + (1000 * (PREWEIGHT - POSTWEIGHT))) + CiCeRatio * C1 * Vi) / (Vepost + Vi + 1000 * (PREWEIGHT - POSTWEIGHT))

                TT0 = 0
                //for(i=1;i<NDAYS;i++)
                for (i = 1; i <= NDAYS; i++) {
                    TT0 += intervals[i] * 1440
                    for (var ktyu = 1; ktyu <= NrTotalTimeSteps; ktyu++) {
                        if (WEEK_TIME[ktyu] == TDD) { CPOSTw[1] = Cw[ktyu]; CPOSTe_996 = Concentration[ktyu]; }
                        if (WEEK_TIME[ktyu] == TT0) { CPRE[i + 1] = Concentration[ktyu]; CPREw[i + 1] = Cw[ktyu] }
                        if (WEEK_TIME[ktyu] == (TT0 + TDD)) { CPOST[i + 1] = Concentration[ktyu]; CPOSTw[i + 1] = Cw[ktyu] }
                    }
                }

                if (INPUT_MODE == "996") { C2 = CPOSTe_996; }
                CPOST[1] = C2;

                /*
                A bit confusing due to use of the same varname.  We initialize the meanPREBUN at zero and cumulate them to get
                the weekly total, and then divide by NDAYS to get the mean predialysis value, for both ecf and whole body.
                */

                meanPREBUN = 0.
                meanPREBUNw = 0.
                for (i = 1; i <= NDAYS; i++) {
                    meanPREBUN = meanPREBUN + CPRE[i]
                    meanPREBUNw = meanPREBUNw + CPREw[i]
                }

                meanPREBUN = meanPREBUN / NDAYS
                meanPREBUNw = meanPREBUNw / NDAYS
                TmeanPREBUN = meanPREBUN
                TmeanPREBUNw = meanPREBUNw

                /* END SECTION W: COMPUTE TACe and TACw and PREBUNw values  ------------------------------*/






                /* BEGIN SECTION X: COMPUTE EQUIVALENT CLEARANCES ---------------------------------------------*/
                /*
                TACw is in mg/ml and is body water.  To compare this to plasma values in mg/dL, we multiply by 0.93 x 100.
                This is what plasmafication means. EKRUave is the Casino/Lopez G/TAC equivalent clearance.
                */

                TTACw_plasmafied = TACw * 93
                EKRUave = G2P / TACw;
                weeklyKT_V_ave = EKRUave * 10080 / V2P

                /* This is the standard Kt/V expressed as a minute clearance and per week, both ecf and whole body, and then
                per week.
                */

                EKRUmax = G / meanPREBUN
                EKRUmaxw = G / meanPREBUNw

                weeklyKt_V_max = EKRUmax * 10080 / V2P
                weeklyKt_V_maxw = EKRUmaxw * 10080 / V2P

                /*
                computing the peakBUN.  If you want, you can also compute EKRUpeak as G divided by MAXPREw.
                Here we calculate the highest predialysis (body water) value from the weekly BUN array.
                */

                MAXPREw = CPREw[1];
                for (i = 2; i <= NDAYS; i++) {
                    if (MAXPREw < CPREw[i]) MAXPREw = CPREw[i];
                }
                MAXPREMGDLw = 93 * MAXPREw;

                /* END SECTION X: COMPUTE EQUIVALENT CLEARANCES ---------------------------------------------*/





                /* BEGIN SECTION Y: COMPUTE EFFECTIVE K (Ke) ---------------------------------------------*/
                /*
                To confuse things, we have used KTOT2 to denote Ke.  Basically, we are solving the single pool equation for
                Kd using whole body values of Cpre and Cpost.  We are solving for Ke here, since this is an effective clearance.
                Because K will appear on both sides of the equation, we begin by inserting KTOT_labday, which is the dialyzer
                clearance.  The initial solution for Ke will be a bit lower than KTOT_labday, with the true value somewhere in
                between.  So we progressively reduce the value for K we input on the right side of the equation, until the
                solution converges.  There were some problems with getting the values to converge, depending on how this reduction
                was accomplished, hence some of the strange adjustment factors on how much to reduce KTOT2 by when doing the
                iterative solution.
                */


                V2PRE = V2P + 1000 * (PREWEIGHT - POSTWEIGHT)
                QFD = -1000 * (PREWEIGHT - POSTWEIGHT) / TDD

                if (DBG == 1) {
                    dbgWindow.document.write("<br>" + "Solve for effective Kd by iteration")
                }

                KTOT2 = KTOT_LABDAY
                KTOT2N = KTOT2
                KTOTADJUST = 0.10

                if (DBG == 1) {
                    dbgWindow.document.write("<br>" + "KTOT2 = " + KTOT2.toString() + "<br>")
                    dbgWindow.document.write("<br>" + "V2PRE= " + V2PRE.toString() + "<br>")
                    dbgWindow.document.write("QFD = " + QFD.toString() + "<br>")
                    dbgWindow.document.write("KRU = " + KRU.toString() + "<br>")
                    dbgWindow.document.write("TDD = " + TDD.toString() + "<br>")
                    dbgWindow.document.write("CPREw[1] = " + CPREw[1].toString() + "<br>")
                    dbgWindow.document.write("CPOSTw[1] = " + CPOSTw[1].toString() + "<br>")
                }


                for (nn = 1; nn <= 250; nn++) {

                    if (nn < 40) {
                        //KTOTADJUST40=(KTOT2-KTOT2N)/(5*(0.5*0.333*NDAYS) +KRU*(0.333*NDAYS-1))
                        KTOTADJUST40 = (KTOT2 - KTOT2N) / (5 * (0.5 * 0.333 * NDAYS) + KRU * (0 - 0.0076 * NDAYS ^ 3 + 0.1358 * NDAYS ^ 2 - 0.4252 * NDAYS + 0.3133))
                        PERCENTADJUST = KTOTADJUST40 / KTOT2
                        if (PERCENTADJUST > 0.001) { KTOTADJUST = KTOTADJUST40 / 5 } else { KTOTADJUST = KTOTADJUST40 }
                    } else {
                        KTOTADJUST = 0.10
                    }


                    if (DBG == 1) {
                        dbgWindow.document.write("<br>" + "KTOTADJUST40 = " + KTOTADJUST40.toString() + "<br>")
                        dbgWindow.document.write("KTOTADJUST = " + KTOTADJUST.toString() + "<br>")
                        dbgWindow.document.write("PERCENTADJUST = " + PERCENTADJUST.toString() + "<br>")
                    }
                    KTOT2 = KTOT2 - KTOTADJUST
                    TERM1 = QFD / Math.log((V2PRE + QFD * TDD) / V2PRE)
                    TERM2 = (G2P - CPREw[1] * (KRU + KTOT2 + QFD)) / (G2P - CPOSTw[1] * (KRU + KTOT2 + QFD))
                    KTOT2N = TERM1 * Math.log(TERM2) - KRU - QFD
                    fract_errorKTOT2 = Math.abs((KTOT2N - KTOT2) / KTOT2)

                    if (DBG == 1) {
                        dbgWindow.document.write("<br>" + "KTOT2 = " + KTOT2.toString() + "<br>")
                        dbgWindow.document.write("KTOT2N = " + KTOT2N.toString() + " -- " + nn.toString() + "<br>")
                        dbgWindow.document.write("fract_errorKTOT2 = " + fract_errorKTOT2.toString() + " -- " + nn.toString() + "<br>")
                    }


                    KTOTLOOPS = nn
                    if (fract_errorKTOT2 <= 0.001) break
                    if (KTOT2N > KTOT2) break

                } //for loop close

                /*
                We now compute eKTV or equilibrated KtV as Ke (which is KTOT2n) x TDD divided by V2P.
                */

                MEKTV = KTOT2N * TDD / V2P
                var KRUSAVE = KRU

                /* END SECTION Y: COMPUTE EFFECTIVE K (Ke) ---------------------------------------------*/






                /* BEGIN SECTION Z:  RECOMPUTE SINGLE_POOL KTV WITH A MORE ACCURATE VALUE OF KRU ---------*/
                /*
                If KRU is computed, not prespecified, then the initial spKTV was wrong, since it was based
                on an approximate value of BUN during the collection period.  now that we have done the 2-pool
                iterative analysis, we know more exactly what the Kru is, and so we revisit the single-pool
                equations to recompute spKTV.  Again, this part is activated only if KRUPS is 999 or if we are in
                V-input mode, identified when INPUT_MODE= 998, since in V-input mode, the initial estimate of Kd was just based on QB and QD.
                */

                if (KRUPS == 999 || INPUT_MODE == 998 || INPUT_MODE == 996) {
                    G = G1P
                    VPOST = V1P
                    KRU = NEWKRU

                    DW1 = (0 - 1) * (WEIGHTLOSS * 1000) / TDD;
                    CA = C2 * (KRU + KTOT_LABDAY + DW1);
                    CB = C1 * (KRU + KTOT_LABDAY + DW1);
                    CD = -DW1 / (KRU + KTOT_LABDAY + DW1);
                    ICOUNT = 0;


                    if (DBG == 1) {
                        dbgWindow.document.write("ICOUNT= " + ICOUNT.toString() + "<br>")
                        dbgWindow.document.write("CA= " + CA.toString() + " CB = " + CB.toString() + "<br>")
                        dbgWindow.document.write("CD= " + CD.toString() + " DW1 = " + DW1.toString() + "<br>")
                        dbgWindow.document.write("KRU= " + KRU.toString() + " KTOT_LABDAY = " + KTOT_LABDAY.toString() + "<br>")
                    }  // end if

                    // Additional traps for the loops
                    KTVDAUG = -Math.log(POSTBUN / PREBUN)
                    KTVEST = KTVDAUG

                    ADJ = 0
                    AJDOLD = 0
                    GBREAK = 0
                    for (; ;) {
                        var Epsilon = 1.e-07
                        Z = Math.pow(Math.max((CA - G), Epsilon) / (CB - G), CD);
                        VPOST = DW1 * TDD / (Z - 1.0) + DW1 * TDD;
                        if (DBG == 1) {
                            dbgWindow.document.write("<br>" + "Z= " + Z.toString() + " VPOST = " + VPOST.toString() + "<br>")
                            dbgWindow.document.write("<br>" + "CA= " + CA.toString() + " G = " + G.toString() + "<br>")
                            dbgWindow.document.write("<br>" + "CB= " + CB.toString() + " CD = " + CD.toString() + "<br>")
                            dbgWindow.document.write("<br>" + "DW1= " + DW1.toString() + " TDD = " + TDD.toString() + "<br>")
                        }

                        C = C1;
                        SCPRE[1] = C
                        DV = (WEIGHTLOSS * 1000) / (intervals[NDAYS] * 1440.0 - TDD);

                        for (i = 1; i <= NDAYS; i++) {

                            if (i == 1) {
                                DW = (0 - 1) * (WEIGHTLOSS * 1000) / TDD;
                                V0 = VPOST + WEIGHTLOSS * 1000;
                                VPOST_I[i] = VPOST
                            } else {
                                DW = -DV * (intervals[i - 1] * 1440.0 - TDD) / TDD;
                                V0 = VPOST - DW * TDD;
                                VPOST_I[i] = VPOST
                            }
                            T = TDD;
                            //        K = KRU + KDIF - DW * (1.0 - (KDIF / (0.894*QBC)));


                            if (KTOT_LABDAY > 0.95 * QBC && INPUT_MODE == 998) {
                                curr_row += "Kd is greater than 95% of QBC; results are unreliable;"
                                batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                                continue
                            }


                            KCONVECT_EUDIAL = (QBW - KDIF) / QBW * ((0 - 1) * DW + HDFPREDIL + HDFPOSTDIL);
                            KTOT_HDF_EUDIAL = (KDIF + KCONVECT_EUDIAL) * DILUTION_FACTOR;
                            KTOT = KTOT_HDF_EUDIAL;



                            K = KRU + KTOT;

                            VF = (V0 + DW * T) / V0;
                            EXPN = -(K + DW) / DW;
                            C = C * Math.pow(VF, EXPN) + (G / (K + DW)) * (1.0 - Math.pow(VF, EXPN));

                            DW = DV;
                            T = intervals[i] * 1440.0 - T;
                            K = KRU;
                            V0 = VPOST;
                            VF = (V0 + DW * T) / V0;
                            EXPN = -(K + DW) / DW;
                            C = C * Math.pow(VF, EXPN) + (G / (K + DW)) * (1.0 - Math.pow(VF, EXPN));
                            JJ = i + 1
                            SCPRE[JJ] = C
                        }

                        ICOUNT = ICOUNT + 1;
                        if (ICOUNT == 200) {
                            TOOMANYI = 1;
                            alert("Too many iterations in loop 2, perhaps you entered invalid values?" + " PATIENT_ID = " + ID_PATIENT);
                            break;

                        }

                        abs_val = (C - C1) / C1;
                        if (abs_val < 0.0) {
                            abs_val = -abs_val;
                        }

                        FractionalErr = abs_val;

                        //  GMATCH softens the correction in G based on C1/C for long sessions

                        if (TDD > 300) {
                            gmatch = 0.4
                        } else { gmatch = 1 }

                        GOLD1P = G

                        ADJOLD = ADJ
                        if (KTVEST > 2.3 && C > C1 && ICOUNT > 1 || KRU > 5 && ICOUNT > 1 && C > C1) {
                            ADJ = -1
                            G = G - 0.01
                        }

                        if (KTVEST > 2.3 && C < C1 && ICOUNT > 1 || KRU > 5 && ICOUNT > 1 && C < C1) {
                            ADJ = 1
                            ADJPROD = ADJ * ADJOLD
                            if (FractionalErr > 0.20 && ADJPROD >= 0) {
                                GADJ = PREBUN / 80
                            } else {
                                GADJ = 0.03
                            }
                            if (ADJPROD < 0) GADJ = 0.005
                            G = G + GADJ
                        }

                        if (KTVEST <= 2.3 || ICOUNT == 1) { G = G * Math.pow(C1 / C, gmatch) }

                        if (DBG == 1) {
                            dbgWindow.document.write("<br>" + "C1= " + C1.toString() + " C = " + C.toString() + "<br>")
                            dbgWindow.document.write("GOLD1P = " + GOLD1P.toString() + "<br>")
                            dbgWindow.document.write("GNEW = " + G.toString() + " -- " + ICOUNT.toString() + "<br>")
                            dbgWindow.document.write("ADJ = " + ADJ.toString() + " -- " + ICOUNT.toString() + "<br>")
                            dbgWindow.document.write("Abs_valC-C1overC1 = " + abs_val.toString() + "<br>")
                            dbgWindow.document.write("FractionalErr = " + FractionalErr.toString() + "<br>")
                        }

                        GTARGET = 0.005
                        if (KTVEST > 2.3 || KRU > 5) GTARGET = 0.01
                        if (FractionalErr <= GTARGET) break

                    } // for loop close
                    G1P = G;
                    V1P = VPOST
                    V1PL = V1P / 1000
                    //Calculate single pool Kt/V
                    KTV1PA = KTOT_LABDAY * TDD / V1P;


                    KTVEQ = KTV1PA * (TDD / (TDD + TATC)); // this correction was because Tatterall EKt/V was not being updated; correction made 15 Jan 2017. Version 2.05.

                }

                /* END SECTION Z:  RECOMPUTE SINGLE_POOL KTV WITH A MORE ACCURATE VALUE OF KRU ---------*/



                /* BEGIN SECTION AA.  Simulating the weekly BUN with Kru set to zero----------*/
                /* Now we are computing the standard KtV due to dialysis only.  So we use the same G2P, V2P as was calculated
                before, and we fix Kdif KTOT_LABDAY and the other treatment
                parameters and run the weekly BUN profile again, but we now reset KRU to zero.  If KRU was zero to begin with, we skip this
                section, since it will just generate the same values for pre and postBUN.  We rename the vars with a preceding letter D,
                to distinguish the weekly BUN array from that when Kru is not zero.  The resulting weekly BUN profile in both ECF, DConcentration[],
                and body water, DCw[], will be higher than when Kru was present.  The DCPRE values and DmeanpreBUN will also be higher.
                The new stdKt/V value is now recomputed as G2P/DmeanPrew.
                */


                if (KRU != 0) {

                    while (DConcentration.length > 0) {
                        DConcentration.pop();
                    }

                    intervals[0] = 0

                    IV2P = V2P
                    IG2P = G2P
                    IDR = DR

                    Vi = IV2P * 2 / 3
                    G = IG2P
                    Ve = IV2P / 3
                    Vepost = IV2P / 3

                    //initializing before any FOR loops
                    CiCeRatio = 1.0

                    var Ce_init = C1 * (1 + KRU / 12)
                    var KRU = 0
                    var PREBUN_init = Ce_init * 93
                    var Ce = Ce_init
                    var Ce_prestart = Ce_init
                    var Ci_prestart = Ce_prestart * CiCeRatio
                    var Ci = Ce * CiCeRatio
                    if (DBG == 1) {
                        dbgWindow.document.write("<br>" + "Begin 2-Pool Loop" + "<br>")
                        dbgWindow.document.write("NDAYS = " + NDAYS.toString() + "<br>")
                        dbgWindow.document.write("Prespecified G (invariate) = " + G.toString() + "<br>")
                        dbgWindow.document.write("Prespecified V2P (mL)  = " + IV2P.toString() + "<br>")
                        dbgWindow.document.write("Initial estimate of Ce_pre  = " + Ce_init.toString() + "<br>")
                        dbgWindow.document.write("Kc = " + Kc.toString() + "<br>")
                        dbgWindow.document.write("Ce = " + Ce.toString() + "<br>")
                        dbgWindow.document.write("Ci = " + Ci.toString() + "<br>" + "<br>")
                    }

                    var FOR2PLOOP = 0
                    z = 0

                    var DW_LABDAY = IDR * (intervals[NDAYS] * 1440.0 - TDD);

                    var Qff = -DW_LABDAY / TDD
                    var QF_LABDAY = -DW_LABDAY / TDD

                    while (CELOOP.length > 0) {
                        CELOOP.pop();
                    }

                    /*-----START LOOPS:  forn1 loop z times around the block - 3 is almost always quite enough.
                    However, if you are looking to experiment with very low clearances, you may not get equilibration
                    for 15 or even more loops.  So if setting Kd and Kr to very low values, check the value of CELOOP()
                    defined below as a function of the number of loops.
                    */

                    for (z = 1; z <= 3; z++) {
                        Ce = Ce_prestart
                        Ci = Ci_prestart

                        /*
                        In this case we are setting Kru to zero deliberately to calculate the treatment only stdKt/V for the same patient
                        with G2P and V2P as calculated from the solver part of the code.
                        */

                        KRU = 0
                        TB = 0.
                        var T = 0.

                        //-forn2 loop CALC

                        for (i = 1; i <= NDAYS; i++) {
                            var TA = TB
                            var TID = TA + TDD
                            var TB = intervals[i] * 1440. + TA
                            var dkkk = 1

                            if (i == 1) {

                                var DW = DR * (intervals[NDAYS] * 1440.0 - TDD);
                                var Vestart = Vepost + DW;
                                var Qff = -DW / TDD
                                var QF_LABDAY = -DW / TDD
                                //var            KTOT_LABDAY=(1+Qff/(0.894*QB))*KDIF-Qff;

                                KCONVECT_EUDIAL = (QBW - KDIF) / QBW * (QF + HDFPREDIL + HDFPOSTDIL);
                                KTOT_LABDAYHDF_EUDIAL = (KDIF + KCONVECT_EUDIAL) * DILUTION_FACTOR;
                                KTOT_LABDAY = KTOT_LABDAYHDF_EUDIAL;



                                var KTOT = KTOT_LABDAY
                            } else {
                                var DW = DR * (intervals[i - 1] * 1440.0 - TDD);
                                var Vestart = Vepost + DW
                            }

                            Nr_time_steps = parseInt((TB - TA) / dt)

                            //--------forn3 LOOP  DOWNUP CYCLE integrate

                            for (j = 1; j <= Nr_time_steps; j++) {

                                var T = TA + j * dt

                                if (T > TID) {
                                    var KTOT = 0.
                                    var Qff = DR
                                    var Vestart = Vepost
                                }
                                else {
                                    var Qff = -DW / TDD
                                    //var      KTOT=(1+Qff/(0.894*QB))*KDIF-Qff;

                                    KCONVECT_EUDIAL = (QBW - KDIF) / QBW * ((0 - 1) * Qff + HDFPREDIL + HDFPOSTDIL);
                                    KTOT_HDF_EUDIAL = (KDIF + KCONVECT_EUDIAL) * DILUTION_FACTOR;
                                    KTOT = KTOT_HDF_EUDIAL;


                                    var KTOT_LOOP = KTOT
                                }

                                if (j == 1) {
                                    VV = Vestart
                                } else {
                                    var VV = VV
                                }

                                rkk[0] = dt * Qff;
                                rkk[1] = dt / VV * (G - Kc * (Ce - Ci) - Ce * (KTOT + KRU) - Ce * Qff)
                                rkk[2] = dt / Vi * (Kc * (Ce - Ci))
                                var VV1 = VV + 1. / 2. * rkk[0]
                                var Ce1 = Ce + 1. / 2. * rkk[1]
                                var Ci1 = Ci + 1. / 2. * rkk[2]
                                rkk2[0] = dt * Qff;
                                rkk2[1] = dt / VV1 * (G - Kc * (Ce1 - Ci1) - Ce1 * (KTOT + KRU) - Ce1 * Qff)
                                rkk2[2] = dt / Vi * (Kc * (Ce1 - Ci1))
                                var VV2 = VV + 1. / 2. * rkk2[0]
                                var Ce2 = Ce + 1. / 2. * rkk2[1]
                                var Ci2 = Ci + 1. / 2. * rkk2[2]
                                rkk3[0] = dt * Qff;
                                rkk3[1] = dt / VV2 * (G - Kc * (Ce2 - Ci2) - Ce2 * (KTOT + KRU) - Ce2 * Qff)
                                rkk3[2] = dt / Vi * (Kc * (Ce2 - Ci2))
                                var VV3 = VV + rkk3[0]
                                var Ce3 = Ce + rkk3[1]
                                var Ci3 = Ci + rkk3[2]
                                rkk4[0] = dt * Qff;
                                rkk4[1] = dt / VV3 * (G - Kc * (Ce3 - Ci3) - Ce3 * (KTOT + KRU) - Ce3 * Qff)
                                rkk4[2] = dt / Vi * (Kc * (Ce3 - Ci3))
                                var VV = VV + 1. / 6. * (rkk[0] + 2 * rkk2[0] + 2 * rkk3[0] + rkk4[0])
                                var Ce = Ce + 1. / 6. * (rkk[1] + 2 * rkk2[1] + 2 * rkk3[1] + rkk4[1])
                                var Ci = Ci + 1. / 6. * (rkk[2] + 2 * rkk2[2] + 2 * rkk3[2] + rkk4[2])

                                if (i == 1 && T == TID) {
                                    var DC2 = Ce
                                }


                                DWEEK_TIME[TA + dkkk] = T
                                DConcentration[TA + dkkk] = Ce
                                DCw[TA + dkkk] = (Ce * VV + Ci * Vi) / (Vi + VV)
                                dkkk++



                            } // end DOWNUP INTEGRATE forn3


                            Cepre_end = Ce
                            Cipre_end = Ci
                            OldCe_prestart = Ce_prestart
                            Ce_prestart = Ce
                            Ci_prestart = Ci
                            VVpre_end = VV

                            CiCeRatio = Ci / Ce

                        } // end one week forn2



                        FOR2PLOOP = FOR2PLOOP + 1
                        CELOOP[z] = Ce

                    } // END z times around the block




                    //---------------------- EXTRACT OUTPUTS
                    IV2PL = V2P / 1000
                    IV2P = V2P
                    //----------------------

                    DWEEK_TIME[0] = 0.
                    DConcentration[0] = Ce_prestart
                    DCw[0] = (Ce_prestart * (IV2P / 3 - QF_LABDAY * TDD) + CiCeRatio * Ce_prestart * Vi) / (IV2P / 3 + Vi - QF_LABDAY * TDD)
                    DTACe = 0.
                    DTACw = 0.



                    for (i = 1; i <= WEEKLENGTH; i++) {
                        time = DWEEK_TIME[i] - DWEEK_TIME[i - 1]
                        DTACe += (DConcentration[i] + DConcentration[i - 1]) * time / 2.
                        DTACw += (DCw[i] + DCw[i - 1]) * time / 2.
                    }

                    DTACe = DTACe / WEEKLENGTH
                    DTACw = DTACw / WEEKLENGTH

                    DConcentration[DConcentration.length - 1] = Ce_prestart

                    DCPRE[1] = Ce_prestart
                    DCPREw[1] = (Ce_prestart * (IV2P / 3 - QF_LABDAY * TDD) + CiCeRatio * Ce_prestart * Vi) / (IV2P / 3 + Vi - QF_LABDAY * TDD)
                    DCPOST[1] = C2

                    TT0 = 0
                    for (i = 1; i < NDAYS; i++) {
                        TT0 += intervals[i] * 1440
                        DCPRE[i + 1] = DConcentration[TT0]
                        DCPREw[i + 1] = DCw[TT0]
                        DCPOST[i] = DConcentration[TDD]
                        DCPOSTw[i] = DCw[TDD]
                        DCPOST[i + 1] = DConcentration[TT0 + TDD]
                        DCPOSTw[i + 1] = DCw[TT0 + TDD]
                    }

                    /*
                    We precede these vars with the letter D so as to not overwrite the previous mean predialysis BUN etc that
                    we obtained when Kru was not zero
                    */

                    DmeanPREBUN = 0.
                    DmeanPREBUNw = 0.



                    for (i = 1; i <= NDAYS; i++) {
                        DmeanPREBUN = DmeanPREBUN + DCPRE[i]
                        DmeanPREBUNw = DmeanPREBUNw + DCPREw[i]

                        if (DBG == 1) {
                            dbgWindow.document.write("DCPRE[1] = " + DCPRE[i].toString() + "<br>")
                            dbgWindow.document.write("DCPREw[1] = " + DCPREw[i].toString() + "<br>")
                        }
                    }



                    DmeanPREBUN = DmeanPREBUN / NDAYS
                    DmeanPREBUNw = DmeanPREBUNw / NDAYS

                    G = G2P
                    PCRN2P = 5.423 * G2P / V2PL + 0.168;
                    DEKRUave = G2P / DTACw;
                    DweeklyKt_V_ave = DEKRUave * 10080 / IV2P
                    DTACw_plasmafied = DTACw * 93

                    DEKRUmax = G / DmeanPREBUN
                    DEKRUmaxw = G / DmeanPREBUNw

                    /* establishing the peak BUN as well as the LABDAY pre and postBUN values.  If you set Kru to some very low amount,
                    the LABDAY pre and postBUN from the simulator should match those input into the Solute-Solver(R)
                    */

                    DMAXPREw = CPREw[1];
                    for (i = 2; i <= NDAYS; i++) {
                        if (DMAXPREw < CPREw[i]) DMAXPREw = CPREw[i];
                    }

                    DMAXPREMGDLw = 93 * DMAXPREw
                    DEKRUkesh = G / DMAXPREw
                    LABDAY_DPREBUN = 93 * DCPRE[1]
                    LABDAY_DPOSTBUN = 93 * DCPOST[1]

                    /*
                    These are the 3 continuous clearances with Kru set to zero
                    */

                    DweeklyKt_V_max = DEKRUmax * 10080 / IV2P
                    DweeklyKt_V_maxw = DEKRUmaxw * 10080 / IV2P
                    DweeklyKt_V_kesh = DEKRUkesh * 10080 / IV2P

                    /*
                    Here, if section AA was not run because Kru was zero, we are just assigning values to the simulator loop outputs, and
                    setting these to those that were run in the original 2-pool loop (forn7)
                    */

                }
                if (KRUSAVE == 0) {
                    DweeklyKt_V_max = weeklyKt_V_max
                    DweeklyKt_V_maxw = weeklyKt_V_maxw
                    DEKRUmaxw = EKRUmaxw
                    DmeanPREBUNw = TmeanPREBUNw
                    DmeanPREBUN = TmeanPREBUN
                    DTACw_plasmafied = TTACw_plasmafied
                    DweeklyKt_V_ave = weeklyKT_V_ave
                }

                /* END SECTION AA.  Simulating the weekly BUN with Kru set to zero----------*/



                /* BEGIN SECTION BB:  SOME OUTPUTS RELATED TO ANTHROPOMETRICS ---------*/
                /*
                Make sure that these values correspond to the header variable names already inserted into row 1 in SECTION B.
                */

                var OUTPUTS = "<--inputs | outputs -- Solute Solver Version -->" // this is a spacer var to separate the input vs. output columns in the spreadsheet.

                if (ANTHRO == 'n') {
                    VANT = 0
                    VRATDATA = 0
                    VTOSRATIO = 0
                    SANSTDKTV = 0
                    weeklyKt_S_maxw = 0
                }
                else {
                    VTOSRATIO = VANT / SA
                    SANSTDKTV = (VANT / SA) / MEDIANVSRATIO * weeklyKt_V_maxw
                    weeklyKt_S_maxw = EKRUmaxw * 10080 / SA * 0.001
                }


                if (KRUPS == 999) {
                    var FULLKRU_stdKt_V = DweeklyKt_V_maxw + NEWKRU * 10080 / V2P;
                } else {
                    var FULLKRU_stdKt_V = DweeklyKt_V_maxw + KRUPS * 10080 / V2P;
                }

                if (ANTHRO == 'y') {
                    D_SANSTDKTV = (VANT / SA) / MEDIANVSRATIO * DweeklyKt_V_maxw
                    D_weeklyKt_S_maxw = DEKRUmaxw * 10080 / SA * 0.001
                    SAN_FULLKRU_TSTDKTV = (VANT / SA) / MEDIANVSRATIO * FULLKRU_stdKt_V
                }

                PCRN1P = 5.423 * G1P / V1PL + 0.168;
                C2_REPORT = 93 * C2;
                C2_REPORTMM = C2_REPORT / 2.8


                if (INPUT_MODE != 996) C2_REPORT = 0;
                if (INPUT_MODE != 996) C2_REPORTMM = 0;

                //POSTBUN=C2_REPORT;
                URRP = 100 * (1 - POSTBUN / PREBUN);
                if (INPUT_MODE == 996) URRP = 100 * (1 - C2_REPORT / PREBUN);


                /* closes Debug window if it was opened  */
                if (DBG == 1) {
                    dbgWindow.document.write("Bye" + "<br>")
                    dbgWindow.document.close()
                }
                /* Write comma-formatted decimals for European output.  JavaScript will only ouptut decimals as periods, so we
                have written a convert function conv2, at the top of the code, and use it to convert the dot-decimal output to
                comma-decimal output.  */



                if (SEP == ";") {
                    if (ANTHRO == 'y') {
                        AGE_euro = conv2(AGE.toFixed(2).toString())
                        HEIGHT_euro = conv2(HEIGHT.toFixed(2).toString())
                        HEIGHT_03937_euro = conv2((HEIGHT / 0.3937).toFixed(2).toString())
                        SA_euro = conv2(SA.toFixed(3).toString())
                        VANT_euro = conv2(VANT.toFixed(2).toString())
                        VRATDATA_euro = conv2(VRATDATA.toFixed(3).toString())
                        VTOSRATIO_euro = conv2(VTOSRATIO.toFixed(3).toString())
                        D_SANSTDKTV_euro = conv2(D_SANSTDKTV.toFixed(3).toString())
                        SANSTDKTV_euro = conv2(SANSTDKTV.toFixed(3).toString())
                        weeklyKt_S_maxw_euro = conv2(weeklyKt_S_maxw.toFixed(3).toString())
                        D_weeklyKt_S_maxw_euro = conv2(D_weeklyKt_S_maxw.toFixed(3).toString())
                        SAN_FULLKRU_TSTDKTV_euro = conv2(SAN_FULLKRU_TSTDKTV.toFixed(3).toString())
                    }

                    if (KRUPS == 999) {
                        UUNCONC_euro = conv2(UUNCONC.toFixed(2).toString())
                        UUNCONC_28_euro = conv2((UUNCONC / 2.8).toFixed(2).toString())
                        UVOL_euro = conv2(UVOL.toFixed(2).toString())
                        UDUR_euro = conv2(UDUR.toFixed(2).toString())
                    }

                    KTOT_LABDAY_euro = conv2(KTOT_LABDAY.toFixed(2).toString())
                    V2PL_euro = conv2(V2PL.toFixed(2).toString())
                    KOA_init_euro = conv2(KOA_init.toFixed(2).toString())
                    PREBUN_euro = conv2(PREBUN.toFixed(2).toString())
                    POSTBUN_euro = conv2(POSTBUN.toFixed(2).toString())
                    PREBUN_28_euro = conv2((PREBUN / 2.8).toFixed(2).toString())
                    POSTBUN_28_euro = conv2((POSTBUN / 2.8).toFixed(2).toString())
                    TACBUN_COL_euro = conv2((TACBUN_COL / 2.8).toFixed(2).toString())
                    QB_euro = conv2(QB.toFixed(1).toString())
                    QD_euro = conv2(QD.toFixed(1).toString())
                    QDDIF_euro = conv2(QDDIF.toFixed(1).toString())
                    TDD_euro = conv2(TDD.toFixed(1).toString())
                    PREWEIGHTORIG_0453592_euro = conv2((PREWEIGHT_ORIG / 0.453592).toFixed(2).toString())
                    POSTWEIGHT_0453592_euro = conv2((POSTWEIGHT / 0.453592).toFixed(2).toString())
                    PREWEIGHTORIG_euro = conv2(PREWEIGHT_ORIG.toFixed(2).toString())
                    POSTWEIGHT_euro = conv2(POSTWEIGHT.toFixed(2).toString())
                    TIMETOPRE_euro = conv2(TIMETOPRE.toFixed(1).toString())
                    HDFPREDIL_euro = conv2(HDFPREDIL.toFixed(1).toString())
                    HDFPOSTDIL_euro = conv2(HDFPOSTDIL.toFixed(1).toString())
                    FAMPUTW_euro = conv2(FAMPUTW.toFixed(2).toString())
                    FAMPUTS_euro = conv2(FAMPUTS.toFixed(2).toString())
                    URRP_euro = conv2(URRP.toFixed(2).toString())
                    KOA_VIVO_UREA_euro = conv2(KOA_VIVO_UREA.toFixed(2).toString())
                    KTV1PA_euro = conv2(KTV1PA.toFixed(3).toString())
                    G1P_euro = conv2(G1P.toFixed(2).toString())
                    G1P_28_euro = conv2((G1P / 28).toFixed(3).toString())
                    PCRN1P_euro = conv2(PCRN1P.toFixed(3).toString())
                    V1PL_euro = conv2(V1PL.toFixed(2).toString())
                    MEKTV_euro = conv2(MEKTV.toFixed(3).toString())
                    KDIF_euro = conv2(KDIF.toFixed(2).toString())
                    G2P_euro = conv2(G2P.toFixed(3).toString())
                    PCRN2P_euro = conv2(PCRN2P.toFixed(3).toString())
                    V2PL_euro = conv2(V2PL.toFixed(2).toString())
                    TTACw_plasmafied_euro = conv2(TTACw_plasmafied.toFixed(2).toString())
                    MAXPREMGDLw_euro = conv2(MAXPREMGDLw.toFixed(2).toString())
                    G2P_28_euro = conv2((G2P / 28).toFixed(3).toString())
                    TTACw_plasmafied_28_euro = conv2((TTACw_plasmafied / 2.8).toFixed(2).toString())
                    MAXPREMGDLw_28_euro = conv2((MAXPREMGDLw / 2.8).toFixed(2).toString())
                    DweeklyKt_V_maxw_euro = conv2(DweeklyKt_V_maxw.toFixed(3).toString())
                    weeklyKt_V_maxw_euro = conv2(weeklyKt_V_maxw.toFixed(3).toString())
                    FULLKRU_stdKt_V_euro = conv2(FULLKRU_stdKt_V.toFixed(3).toString())
                    EKRUave_euro = conv2(EKRUave.toFixed(2).toString())
                    NEWKRU_euro = conv2(NEWKRU.toFixed(3).toString())
                    KRUPS_euro = conv2(KRUPS.toFixed(3).toString())
                    VERSION_euro = conv2(VERSION.toFixed(2).toString())
                    if (SPECMODE == 1) MULTIPURPOSE_euro = conv2(MULTIPURPOSE.toString())
                    C2_REPORT_euro = conv2(C2_REPORT.toFixed(2).toString());
                    C2_REPORTMM_euro = conv2(C2_REPORTMM.toFixed(2).toString());
                    Kc_euro = conv2(Kc.toFixed(2).toString());
                }

                /* END SECTION BB. SOME OUTPUTS RELATED TO ANTHROPOMETRICS  -----------*/




                /* BEGIN SECTION CC:  WRITE OUTPUT TO REPORT  ---------*/

                /* Writing to the comma-delimited or semicolon-delimited file, after rewriting the inputs --------*/

                /* Writing dot-decimal formatted output to comma-delimited rows in batch.window. */

                if (INPUT_MODE == "998" && KTOT_LABDAY > (0.85 * QBC)) {
                    curr_row += "Volume-input mode Error! KD is greater than 0.85 x Qb. Values not reliable.";
                    batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")
                    continue;
                } else {


                    if (SEP == ",") {
                        curr_row += OUTPUTS.toString() + "," + VERSION.toFixed(2).toString() + "," + ERRORMES_PREWEIGHT.toString() + "," + MODE.toString() + "," + URRP.toFixed(2).toString() + "," + KTV1PA.toFixed(3).toString() + "," + KTOT_LABDAY.toFixed(2).toString() + "," + KDIF.toFixed(2).toString() + ","
                        if (BUNUNITS == 'mg/dl') {
                            curr_row += MEKTV.toFixed(3).toString() + "," + G2P.toFixed(3).toString() + "," + PCRN2P.toFixed(3).toString() + ","
                            curr_row += V2PL.toFixed(3).toString() + "," + TTACw_plasmafied.toFixed(2).toString() + "," + MAXPREMGDLw.toFixed(2).toString() + ","
                        }
                        if (BUNUNITS == 'mmol/l') {
                            curr_row += MEKTV.toFixed(3).toString() + "," + (G2P / 28).toFixed(3).toString() + "," + PCRN2P.toFixed(3).toString() + ","
                            curr_row += V2PL.toFixed(3).toString() + "," + (TTACw_plasmafied / 2.8).toFixed(2).toString() + "," + (MAXPREMGDLw / 2.8).toFixed(2).toString() + ","
                        }
                        curr_row += KRUPS.toFixed(3).toString() + "," + NEWKRU.toFixed(3).toString() + ","
                        curr_row += DweeklyKt_V_maxw.toFixed(3).toString() + "," + FULLKRU_stdKt_V.toFixed(3).toString() + ","
                        if (ANTHRO == 'y') {
                            curr_row += VANT.toFixed(3).toString() + "," + VRATDATA.toFixed(3).toString() + ","
                            curr_row += SA.toFixed(3).toString() + "," + VTOSRATIO.toFixed(3).toString() + ","
                            curr_row += D_SANSTDKTV.toFixed(3).toString() + "," + SAN_FULLKRU_TSTDKTV.toFixed(3).toString() + "," + EKRUave.toFixed(3).toString() + ","
                            if (BUNUNITS == 'mg/dl') {
                                curr_row += C2_REPORT.toFixed(2).toString() + ","
                            }
                            if (BUNUNITS == 'mmol/l') {
                                curr_row += C2_REPORTMM.toFixed(2).toString() + ","
                            }
                            curr_row += TACBUN_COL.toFixed(2).toString()
                        } else {
                            curr_row += "no ANTHRO" + "," + "no ANTHRO" + ","
                            curr_row += "no ANTHRO" + "," + "no ANTHRO" + ","
                            curr_row += "no SA" + "," + "no SA" + "," + EKRUave.toFixed(3).toString() + ","
                            if (BUNUNITS == 'mg/dl') {
                                curr_row += C2_REPORT.toFixed(2).toString() + ","
                            }
                            if (BUNUNITS == 'mmol/l') {
                                curr_row += C2_REPORTMM.toFixed(2).toString() + ","
                            }
                            curr_row += TACBUN_COL.toFixed(2).toString()
                        }
                    } // endif SEP=comma


                    /* writing same output to semi-colon (;)-delimited rows in batch window if ; were used in the input file.  */



                    if (SEP == ";") {
                        curr_row += OUTPUTS.toString() + ";" + VERSION_euro.toString() + ";" + ERRORMES_PREWEIGHT.toString() + ";" + MODE.toString() + ";" + URRP_euro.toString() + ";" + KTV1PA_euro.toString() + ";" + KTOT_LABDAY_euro.toString() + ";" + KDIF_euro.toString() + ";"
                        if (BUNUNITS == 'mg/dl') {
                            curr_row += MEKTV_euro.toString() + ";" + G2P_euro.toString() + ";" + PCRN2P_euro.toString() + ";"
                            curr_row += V2PL_euro.toString() + ";" + TTACw_plasmafied_euro.toString() + ";" + MAXPREMGDLw_euro.toString() + ";"
                        }
                        if (BUNUNITS == 'mmol/l') {
                            curr_row += MEKTV_euro.toString() + ";" + G2P_28_euro.toString() + ";" + PCRN2P_euro.toString() + ";"
                            curr_row += V2PL_euro.toString() + ";" + TTACw_plasmafied_28_euro.toString() + ";" + MAXPREMGDLw_28_euro.toString() + ";"
                        }
                        curr_row += KRUPS_euro.toString() + ";" + NEWKRU_euro.toString() + ";"
                        curr_row += DweeklyKt_V_maxw_euro.toString() + ";" + FULLKRU_stdKt_V_euro.toString() + ";"
                        if (ANTHRO == 'y') {
                            curr_row += VANT_euro.toString() + ";" + VRATDATA_euro.toString() + ";"
                            curr_row += SA_euro.toString() + ";" + VTOSRATIO_euro.toString() + ";"
                            curr_row += D_SANSTDKTV_euro.toString() + ";" + SAN_FULLKRU_TSTDKTV_euro.toString() + ";" + EKRUave_euro.toString() + ";"
                            if (BUNUNITS == 'mg/dl') {
                                curr_row += C2_REPORT_euro.toString() + ";"
                            }
                            if (BUNUNITS == 'mmol/l') {
                                curr_row += C2_REPORTMM_euro.toString() + ";"
                            }
                            curr_row += TACBUN_COL_euro.toString()
                        } else {
                            curr_row += "no ANTHRO" + ";" + "no ANTHRO" + ";"
                            curr_row += "no ANTHRO" + ";" + "no ANTHRO" + ";"
                            curr_row += "no SA" + ";" + "no SA" + ";" + EKRUave_euro.toString() + ";"
                            if (BUNUNITS == 'mg/dl') {
                                curr_row += C2_REPORT_euro.toString() + ";"
                            }
                            if (BUNUNITS == 'mmol/l') {
                                curr_row += C2_REPORTMM_euro.toString() + ";"
                            }
                            curr_row += TACBUN_COL_euro.toString()
                        }
                    } // endif SEP=semicolon

                    batchWindow.document.write("<tr><td nowrap>" + curr_row + "</td></tr>")

                }  // end of KTOT> 0.85 QB if statement

                /*
                WRITING TO THE REPORT WINDOW when REPORT=y
                */

                if (REPORT == "y") {

                    if (SEP == ",") {
                        newWindow.document.write("<p align=\"center\"><b>SOLUTE-SOLVER<sup>&#174;</sup> <small>version " + VERSION.toFixed(2).toString() + " -- September 25, 2021 </small>: 2-pool Kinetic Modeling Results &nbsp;-- &nbsp;Patient ID = " + ID_PATIENT.toString() + "</b></p>")
                        newWindow.document.write("<BLOCKQUOTE>")
                        newWindow.document.write("<HR>")
                        newWindow.document.write("<HR>")
                        newWindow.document.write("<table border=0")
                        newWindow.document.write("<tr> <td valign=\"top\">")
                        newWindow.document.write("<B><I>These were your inputs</I></B><BLOCKQUOTE>")
                        //newWindow.document.write("ICOUNT = "+ICOUNT.toString()+"<br>"+"<br>")
                        //newWindow.document.write("FOR2PLOOP = "+FOR2PLOOP.toString()+"<br>"+"<br>")
                        //newWindow.document.write("KTOTLOOPS = "+KTOTLOOPS.toString()+"<br>"+"<br>")


                        if (AGE == "") {
                            AGE0 = "not supplied"
                            newWindow.document.write("AGE = " + AGE0.toString() + "<br>")
                        }
                        else {
                            newWindow.document.write("AGE = " + "<b>" + AGE.toFixed(2).toString() + "</b>" + "<br>")
                        }

                        if (HEIGHT == "") {
                            HEIGHT0 = "not supplied"
                            newWindow.document.write("Height in inches = " + HEIGHT0.toString() + "<br>" + "<br>")
                        }
                        else {
                            if (HTUNITS == 'in') newWindow.document.write("Height (in) = " + "<b>" + HEIGHT.toFixed(2).toString() + "</b>" + "<br>" + "<br>")
                            if (HTUNITS == 'cm') newWindow.document.write("Height (cm) = " + "<b>" + (HEIGHT / 0.3937).toFixed(2).toString() + "</b>" + "<br>")
                        }
                        if (KRUPS != 999) newWindow.document.write("Kru as entered (mL/min) = " + "<b>" + KRUPS.toString() + "</b>" + "<br>" + "<br>")
                        newWindow.document.write("Dialyzer = " + "<b>" + DZERNAME.toString() + "</b>" + "<br>")


                        if (INPUT_MODE == 999) {
                            newWindow.document.write("Kd input = " + "<b>" + MULTIPURPOSE.toFixed(2).toString() + "</b>" + "<br>")
                        } else if (INPUT_MODE == 998) {
                            newWindow.document.write("V input = " + "<b>" + MULTIPURPOSE.toFixed(2).toString() + "</b>" + "<br>")
                        } else if (INPUT_MODE == 997) {
                            newWindow.document.write("OCM KT (L) = " + "<b>" + MULTIPURPOSE.toFixed(2).toString() + "</b>" + "<br>")
                        } else {
                            newWindow.document.write("K<sub>0</sub>A = " + "<b>" + KOA_init.toString() + "</b>" + "<br>")
                        }


                        if (BUNUNITS == 'mg/dl') {
                            newWindow.document.write("Predialysis BUN (mg/dL) = " + "<b>" + PREBUN.toFixed(2).toString() + "</b>" + "<br>")
                            if (INPUT_MODE != 996) newWindow.document.write("Postdialysis BUN (mg/dL) = " + "<b>" + POSTBUN.toFixed(2).toString() + "</b>" + "<br>")
                        }
                        if (BUNUNITS == 'mmol/l') {
                            newWindow.document.write("Predialysis BUN (mmol/L) = " + "<b>" + (PREBUN / 2.8).toFixed(2).toString() + "</b>" + "<br>")
                            if (INPUT_MODE != 996) newWindow.document.write("Postdialysis BUN (mmol/L) = " + "<b>" + (POSTBUN / 2.8).toFixed(2).toString() + "</b>" + "<br>")
                        }

                        newWindow.document.write("Blood flow rate (mL/min) = " + "<b>" + QB.toFixed(0).toString() + "</b>" + "<br>")
                        newWindow.document.write("Dialysate flow rate (mL/min) = " + "<b>" + QD.toString() + "</b>" + "<br>")
                        newWindow.document.write("Dialysate flow rate avail. for diffusion (mL/min) = " + "<b>" + QDDIF.toString() + "</b>" + "<br>")
                        newWindow.document.write("Patient gender = " + "<b>" + GENDER.toString() + "</b>" + "<br>")
                        newWindow.document.write("Session length (min) = " + "<b>" + TDD.toString() + "</b>" + "<br>")
                        if (WTUNITS == 'lb') {
                            newWindow.document.write("Predialysis weight (lb) = " + "<b>" + (PREWEIGHT_ORIG / 0.453592).toFixed(2).toString() + "</b>" + "<br>")
                            newWindow.document.write("Postdialysis weight (lb) = " + "<b>" + (POSTWEIGHT / 0.453592).toFixed(2).toString() + "</b>" + "<br>")
                        }

                        if (WTUNITS == 'kg') {
                            newWindow.document.write("Predialysis weight (kg) = " + "<b>" + PREWEIGHT_ORIG.toFixed(2).toString() + "</b>" + "<br>")
                            newWindow.document.write("Postdialysis weight (kg) = " + "<b>" + POSTWEIGHT.toFixed(2).toString() + "</b>" + "<br>")
                        }
                        if (ERRORMES_PREWEIGHT != 'none') newWindow.document.write("PREWEIGHT was reset to POSTWEIGHT + 0.01kg" + "<br>")

                        newWindow.document.write("Schedule: " + "<b>" + S_SCHEDULE.toString() + "</b>" + "<br>")
                        newWindow.document.write("Sessions per week: " + "<b>" + S_NDAYS.toString() + "</b>" + "<br>")
                        newWindow.document.write("Lab day: " + "<b>" + LABDAY.toString() + "</b>" + "<br>")
                        newWindow.document.write("Lab date: " + "<b>" + LABDATE.toString() + "</b>" + "<br>" + "<br>")
                        if (KRUPS == 999) {
                            newWindow.document.write("<I>Urinary collection data for Kru</I>" + "<br>")
                            if (BUNUNITS == 'mg/dl') newWindow.document.write("Urinary UN concentration (mg/dL) = " + "<b>" + UUNCONC.toFixed(2).toString() + "</b>" + "<br>")
                            if (BUNUNITS == 'mmol/l') newWindow.document.write("Urinary UN concentration (mmol/L) = " + "<b>" + (UUNCONC / 2.8).toFixed(2).toString() + "</b>" + "<br>")
                            newWindow.document.write("Urinary volume (ml) = " + "<b>" + UVOL.toFixed(2).toString() + "</b>" + "<br>")
                            newWindow.document.write("Duration (min)  = " + "<b>" + UDUR.toFixed(2).toString() + "</b>" + "<br>")
                            newWindow.document.write("Time from end of collection" + "<br>" + "&nbsp;&nbsp;to start of dialysis (min) = " + "<b>" + TIMETOPRE.toFixed(2).toString() + "</b>" + "<br>" + "<br>")
                        }

                        if (HDF == 1) {
                            newWindow.document.write("<I>Hemodiafiltraton fluid infusion rates</I>" + "<br>")
                            newWindow.document.write("Pre-dilution (mL/min) = " + "<b>" + HDFPREDIL.toFixed(1).toString() + "</b>" + "<br>")
                            newWindow.document.write("Post-dilution (mL/min) = " + "<b>" + HDFPOSTDIL.toFixed(1).toString() + "</b>" + "<br>" + "<br>")
                        }

                        newWindow.document.write("EXTRA1 = " + "<b>" + EXTRA1.toString() + "</b>" + "<br>")
                        newWindow.document.write("QDPLUS = " + "<b>" + QDPLUS.toString() + "</b>" + "<br>" + "<br>")

                        if (FAMPUTW > 0) {
                            newWindow.document.write("Percent amputation (weight) = " + "<b>" + FAMPUTW.toString() + "</b>" + "<br>")
                            newWindow.document.write("Percent amputation (SA) = " + "<b>" + FAMPUTS.toString() + "</b>" + "<br>")
                        }

                        newWindow.document.write("</BLOCKQUOTE><br>")
                        newWindow.document.write("</td>")

                        newWindow.document.write("<td valign=\"top\">")
                        newWindow.document.write("<B><I>These are your results</I></B><BLOCKQUOTE>")
                        if (TOOMANYI == 1) newWindow.document.write("<b>" + "Results for this patient not valid: Too many iterations in 1-pool code" + "</b>" + "<br>" + "<br>")
                        if (INPUT_MODE == 996 && BUNUNITS == 'mg/dl') newWindow.document.write("Estimated PostBUN (mg/dL) " + "<b>" + C2_REPORT.toFixed(2).toString() + "</b>" + "<br>")
                        if (INPUT_MODE == 996 && BUNUNITS == 'mmol/l') newWindow.document.write("Estimated PostBUN (mmol/L) " + "<b>" + C2_REPORTMM.toFixed(2).toString() + "</b>" + "<br>")

                        newWindow.document.write("Input mode: " + "<b>" + MODE.toString() + "</b>" + "<br>" + "<br>")

                        newWindow.document.write("<I>Single-pool modeling outputs:</I><BR>")
                        newWindow.document.write("Urea reduction ratio (as percent) = " + "<b>" + URRP.toFixed(2).toString() + "</b>" + "<br>")


                        if (INPUT_MODE == 999) {
                            newWindow.document.write("Entered Kd_LABDAY (incl. Qf, mL/min) = " + "<b>" + MULTIPURPOSE.toFixed(2).toString() + "</b>" + "<br>")
                        } else {
                            newWindow.document.write("Calculated Kd_LABDAY (incl. Qf and HDF, mL/min) = " + "<b>" + KTOT_LABDAY.toFixed(2).toString() + "</b>" + "<br>")
                        }

                        newWindow.document.write("Kdif (mL/min) = " + "<b>" + KDIF.toFixed(2).toString() + "</b>" + "<br>")
                        if (SPECMODE == "1" && HDF == "1") newWindow.document.write("<b><small>" + "This KDIF will be internally adjusted downward for dilution when HDFPREDIL is present." + "</b></small>" + "<br>")


                        newWindow.document.write("Single-pool Kt/V (incl. Kru) = " + "<b>" + KTV1PA.toFixed(3).toString() + "</b>" + "<br>")

                        if (BUNUNITS == 'mg/dl') {
                            newWindow.document.write("G_1_pool (mg/min) = " + "<b>" + G1P.toFixed(2).toString() + "</b>" + "<br>")
                        }
                        if (BUNUNITS == 'mmol/l') {
                            newWindow.document.write("G_1_pool (mmol/min) = " + "<b>" + (G1P / 28).toFixed(3).toString() + "</b>" + "<br>")
                        }

                        newWindow.document.write("PCRn_1_pool (g/kg/day) = " + "<b>" + PCRN1P.toFixed(3).toString() + "</b>" + "<br>")
                        newWindow.document.write("V_1_pool (liters) = " + "<b>" + V1PL.toFixed(2).toString() + "</b>" + "<br>" + "<br>")
                        newWindow.document.write("<I>Two-pool and equilibrated modeling outputs:</I><BR>")
                        newWindow.document.write("Equilibrated Kt/V = " + "<b>" + MEKTV.toFixed(3).toString() + "</b>" + "<br>")
                        newWindow.document.write("Kc (mL/min) = " + "<b>" + Kc.toFixed(2).toString() + "</b>" + "<br>" + "<br>")

                        if (BUNUNITS == 'mg/dl') {
                            newWindow.document.write("G_2_pool (mg/min) = " + "<b>" + G2P.toFixed(3).toString() + "</b>" + "<br>")

                            newWindow.document.write("PCRn_2_pool (g/kg/day) = " + "<b>" + PCRN2P.toFixed(2).toString() + "</b>" + "<br>")
                            newWindow.document.write("V_2_pool (liters) = " + "<b>" + V2PL.toFixed(2).toString() + "</b>" + "<br>")
                            newWindow.document.write("TAC_whole body UN (water x 0.93 in mg/dL) = " + "<b>" + TTACw_plasmafied.toFixed(2).toString() + "</b>" + "<br>")
                            newWindow.document.write("Peak BUN (whole body) (water x 0.93 in mg/dL) = " + "<b>" + MAXPREMGDLw.toFixed(2).toString() + "</b>" + "<br>" + "<br>")

                        }
                        if (BUNUNITS == 'mmol/l') {
                            newWindow.document.write("G_2_pool (mmol/min) = " + "<b>" + (G2P / 28).toFixed(3).toString() + "</b>" + "<br>")
                            newWindow.document.write("PCRn_2_pool (g/kg/day) = " + "<b>" + PCRN2P.toFixed(2).toString() + "</b>" + "<br>")
                            newWindow.document.write("V_2_pool (liters) = " + "<b>" + V2PL.toFixed(2).toString() + "</b>" + "<br>")
                            newWindow.document.write("TAC_whole body UN (water x 0.93 in mmol/L) = " + "<b>" + (TTACw_plasmafied / 2.8).toFixed(2).toString() + "</b>" + "<br>")
                            newWindow.document.write("Peak BUN (whole body) (water x 0.93 in mmol/L) = " + "<b>" + (MAXPREMGDLw / 2.8).toFixed(2).toString() + "</b>" + "<br>" + "<br>")
                        }


                        newWindow.document.write("<I>Continuous equivalent clearances:</I><BR>")
                        newWindow.document.write("Dialysis_stdKt/V = " + "<b>" + DweeklyKt_V_maxw.toFixed(3).toString() + "</b>" + "<br>")
                        newWindow.document.write("Original stdKt/V (with compressed Kru) = " + "<b>" + weeklyKt_V_maxw.toFixed(3).toString() + "</b>" + "<br>")
                        newWindow.document.write("Total stdKt/V (with 100% Kru)= " + "<b>" + FULLKRU_stdKt_V.toFixed(3).toString() + "</b>" + "<br>" + "<br>")
                        newWindow.document.write("Casino EKRU (mL/min)= " + "<b>" + EKRUave.toFixed(3).toString() + "</b>" + "<br>" + "<br>")

                        newWindow.document.write("<I>Residual renal clearances:</I><BR>")
                        if (KRUPS == 999) {
                            newWindow.document.write("Kru from urine collection (mL/min) = " + "<b>" + NEWKRU.toFixed(3).toString() + "</b>" + "<br>")
                            newWindow.document.write("BUN during urine collection period = " + "<b>" + (93 * TACBUN_COL).toFixed(2).toString() + "</b>" + " mg/dL" + "<br>" + "<br>")
                        } else {
                            newWindow.document.write("Kru as entered (mL/min) = " + "<b>" + KRUPS.toFixed(3).toString() + "</b>" + "<br>" + "<br>")
                        }
                        newWindow.document.write("<I>Anthropometry-related outputs:</I><BR>")
                        if (FAMPUTW > 0) {
                            newWindow.document.write("<I>Interpret with caution in patients with amputations.</I><br>")
                        }
                        if (ANTHRO == 'y') {
                            newWindow.document.write("Surface area (Dubois or GG) = " + "<b>" + SA.toFixed(3).toString() + "</b>" + "<br>")
                            newWindow.document.write("V anthropometric (Vant, Watson or Morg) = " + "<b>" + VANT.toFixed(3).toString() + "</b>" + "<br>")
                            newWindow.document.write("Volume Ratio (Modeled /Anthropometric) = " + "<b>" + VRATDATA.toFixed(3).toString() + "</b>" + "<br>")
                            newWindow.document.write("Vant to Surface Area Ratio = " + "<b>" + VTOSRATIO.toFixed(3).toString() + "</b>" + "<br>" + "<br>")
                            newWindow.document.write("<I>SA-normalized adequacy values (experimental):</I><BR>")
                            newWindow.document.write("Vant/SA-normalized Dialysis_stdKt/V = " + "<b>" + D_SANSTDKTV.toFixed(3).toString() + "</b>" + "<br>")
                            //newWindow.document.write("Vant/SA-normalized stdKt/V (with Kru) = "+"<b>"+SANSTDKTV.toFixed(3).toString()+"</b>"+"<br>")
                            //newWindow.document.write("Dialysis_stdKt/S x 0.001  = "+"<b>"+D_weeklyKt_S_maxw.toFixed(3).toString()+"</b>"+"<br>")
                            //newWindow.document.write("stdKt/S x 0.001  = "+"<b>"+weeklyKt_S_maxw.toFixed(3).toString()+"</b>"+"<br>")
                            newWindow.document.write("SA-normalized Total stdKt/V (with 100% Kru) = " + "<b>" + SAN_FULLKRU_TSTDKTV.toFixed(3).toString() + "</b>" + "<br>")
                        } else {
                            newWindow.document.write("Vant or S not calculable" + "<br>")
                        }

                        //newWindow.document.write("TACUDUR = "+"<b>"+TACUDUR.toFixed(3).toString()+"</b>"+"<br>")

                        newWindow.document.write("</BLOCKQUOTE><br>")
                        newWindow.document.write("</td>")
                        newWindow.document.write("</tr>")
                        newWindow.document.write("</table>")
                        newWindow.document.write("<HR>")
                        newWindow.document.write("<HR>")
                        newWindow.document.write("</BLOCKQUOTE>")
                        newWindow.document.write("<P CLASS=\"pagebreakhere\">")
                    } // end if SEP=comman


                    if (SEP == ";") {
                        newWindow.document.write("<p align=\"center\"><b>SOLUTE-SOLVER<sup>&#174;</sup> <small>version " + VERSION.toString() + " -- September 25, 2021 </small>: 2-pool Kinetic Modeling Results &nbsp;-- &nbsp;Patient ID = " + ID_PATIENT.toString() + "<br>" + "<small>European Format: Commas used as decimal separator</small>" + "</b></p>")
                        newWindow.document.write("<BLOCKQUOTE>")
                        newWindow.document.write("<HR>")
                        newWindow.document.write("<HR>")
                        newWindow.document.write("<table border=0")
                        newWindow.document.write("<tr> <td valign=\"top\">")
                        newWindow.document.write("<B><I>These were your inputs</I></B><BLOCKQUOTE>")
                        //newWindow.document.write("ICOUNT = "+ICOUNT.toString()+"<br>"+"<br>")
                        //newWindow.document.write("FOR2PLOOP = "+FOR2PLOOP.toString()+"<br>"+"<br>")
                        //newWindow.document.write("KTOTLOOPS = "+KTOTLOOPS.toString()+"<br>"+"<br>")

                        if (AGE == "") { AGE0 = "not supplied"; newWindow.document.write("AGE = " + AGE0.toString() + "<br>"); }
                        else { newWindow.document.write("AGE = " + "<b>" + AGE_euro.toString() + "</b>" + "<br>") }

                        if (HEIGHT == "") { HEIGHT0 = "not supplied"; newWindow.document.write("Height in inches = " + HEIGHT0.toString() + "<br>" + "<br>"); }
                        else {
                            if (HTUNITS == 'in') newWindow.document.write("Height (in) = " + "<b>" + HEIGHT_euro.toString() + "</b>" + "<br>" + "<br>");
                            if (HTUNITS == 'cm') newWindow.document.write("Height (cm) = " + "<b>" + HEIGHT_03937_euro.toString() + "</b>" + "<br>");
                        }


                        if (KRUPS != 999) newWindow.document.write("Kru as entered (mL/min) = " + "<b>" + KRUPS_euro.toString() + "</b>" + "<br>" + "<br>")

                        newWindow.document.write("Dialyzer = " + "<b>" + DZERNAME.toString() + "</b>" + "<br>")

                        if (INPUT_MODE == 999) {
                            newWindow.document.write("Kd input = " + "<b>" + MULTIPURPOSE_euro.toString() + "</b>" + "<br>")
                        } else if (INPUT_MODE == 998) {
                            newWindow.document.write("V input = " + "<b>" + MULTIPURPOSE_euro.toString() + "</b>" + "<br>")
                        } else if (INPUT_MODE == 997) {
                            newWindow.document.write("OCM KT (L) = " + "<b>" + MULTIPURPOSE_euro.toString() + "</b>" + "<br>")
                        } else {
                            newWindow.document.write("K<sub>0</sub>A = " + "<b>" + KOA_init_euro.toString() + "</b>" + "<br>")
                        }



                        if (BUNUNITS == 'mg/dl') {
                            newWindow.document.write("Predialysis BUN (mg/dL) = " + "<b>" + PREBUN_euro.toString() + "</b>" + "<br>")
                            if (INPUT_MODE != 996) newWindow.document.write("Postdialysis BUN (mg/dL) = " + "<b>" + POSTBUN_euro.toString() + "</b>" + "<br>")
                        }
                        if (BUNUNITS == 'mmol/l') {
                            newWindow.document.write("Predialysis BUN (mmol/L) = " + "<b>" + PREBUN_28_euro.toString() + "</b>" + "<br>")
                            if (INPUT_MODE != 996) newWindow.document.write("Postdialysis BUN (mmol/L) = " + "<b>" + POSTBUN_28_euro.toString() + "</b>" + "<br>")
                        }

                        newWindow.document.write("Blood flow rate (mL/min) = " + "<b>" + QB_euro.toString() + "</b>" + "<br>")
                        newWindow.document.write("Dialysate flow rate (mL/min) = " + "<b>" + QD_euro.toString() + "</b>" + "<br>")
                        newWindow.document.write("Dialysate flow rate avail. for diffusion (mL/min) = " + "<b>" + QDDIF_euro.toString() + "</b>" + "<br>")
                        newWindow.document.write("Patient gender = " + "<b>" + GENDER.toString() + "</b>" + "<br>")
                        newWindow.document.write("Session length (min) = " + "<b>" + TDD_euro.toString() + "</b>" + "<br>")
                        if (WTUNITS == 'lb') {
                            newWindow.document.write("Predialysis weight (lb) = " + "<b>" + PREWEIGHTORIG_0453592_euro.toString() + "</b>" + "<br>")
                            newWindow.document.write("Postdialysis weight (lb) = " + "<b>" + POSTWEIGHT_0453592_euro.toString() + "</b>" + "<br>")
                        }

                        if (WTUNITS == 'kg') {
                            newWindow.document.write("Predialysis weight (kg) = " + "<b>" + PREWEIGHTORIG_euro.toString() + "</b>" + "<br>")
                            newWindow.document.write("Postdialysis weight (kg) = " + "<b>" + POSTWEIGHT_euro.toString() + "</b>" + "<br>")
                        }
                        if (ERRORMES_PREWEIGHT != 'none') newWindow.document.write("PREWEIGHT was reset to POSTWEIGHT + 0.01kg" + "<br>")

                        newWindow.document.write("Schedule: " + "<b>" + S_SCHEDULE.toString() + "</b>" + "<br>")
                        newWindow.document.write("Sessions per week: " + "<b>" + S_NDAYS.toString() + "</b>" + "<br>")
                        newWindow.document.write("Lab day: " + "<b>" + LABDAY.toString() + "</b>" + "<br>")
                        newWindow.document.write("Lab date: " + "<b>" + LABDATE.toString() + "</b>" + "<br>" + "<br>")
                        if (KRUPS == 999) {
                            newWindow.document.write("<I>Urinary collection data for Kru</I>" + "<br>")
                            if (BUNUNITS == 'mg/dl') newWindow.document.write("Urinary UN concentration (mg/dL) = " + "<b>" + UUNCONC_euro.toString() + "</b>" + "<br>")
                            if (BUNUNITS == 'mmol/l') newWindow.document.write("Urinary UN concentration (mmol/L) = " + "<b>" + UUNCONC_28_euro.toString() + "</b>" + "<br>")
                            newWindow.document.write("Urinary volume (ml) = " + "<b>" + UVOL_euro.toString() + "</b>" + "<br>")
                            newWindow.document.write("Duration (min)  = " + "<b>" + UDUR_euro.toString() + "</b>" + "<br>")
                            newWindow.document.write("Time from end of collection" + "<br>" + "&nbsp;&nbsp;to start of dialysis (min) = " + "<b>" + TIMETOPRE_euro.toString() + "</b>" + "<br>" + "<br>")
                        }

                        if (HDF == 1) {
                            newWindow.document.write("<I>Hemodiafiltraton fluid infusion rates</I>" + "<br>")
                            newWindow.document.write("Pre-dilution (mL/min) = " + "<b>" + HDFPREDIL_euro.toString() + "</b>" + "<br>")
                            newWindow.document.write("Post-dilution (mL/min) = " + "<b>" + HDFPOSTDIL_euro.toString() + "</b>" + "<br>" + "<br>")
                        }

                        newWindow.document.write("EXTRA1 = " + "<b>" + EXTRA1.toString() + "</b>" + "<br>")
                        newWindow.document.write("QDPLUS = " + "<b>" + QDPLUS.toString() + "</b>" + "<br>" + "<br>")

                        if (FAMPUTW > 0) {
                            newWindow.document.write("Percent amputation (weight) = " + "<b>" + FAMPUTW_euro.toString() + "</b>" + "<br>")
                            newWindow.document.write("Percent amputation (SA) = " + "<b>" + FAMPUTS_euro.toString() + "</b>" + "<br>")
                        }

                        newWindow.document.write("</BLOCKQUOTE><br>")
                        newWindow.document.write("</td>")

                        newWindow.document.write("<td valign=\"top\">")
                        newWindow.document.write("<B><I>These are your results</I></B><BLOCKQUOTE>")
                        if (TOOMANYI == "1") newWindow.document.write("<b>" + "Results for this patient not valid:  Too many iterations in 1-pool code" + "</b>" + "<br>" + "<br>")

                        if (INPUT_MODE == 996 && BUNUNITS == 'mg/dl') newWindow.document.write("Estimated PostBUN (mg/dL) " + "<b>" + C2_REPORT_euro.toString() + "</b>" + "<br>")
                        if (INPUT_MODE == 996 && BUNUNITS == 'mmol/l') newWindow.document.write("Estimated PostBUN (mmol/L) " + "<b>" + C2_REPORTMM_euro.toString() + "</b>" + "<br>")

                        newWindow.document.write("Input mode: " + "<b>" + MODE.toString() + "</b>" + "<br>" + "<br>")

                        newWindow.document.write("<I>Single-pool modeling outputs:</I><BR>")
                        newWindow.document.write("Urea reduction ratio (as percent) = " + "<b>" + URRP_euro.toString() + "</b>" + "<br>")


                        if (INPUT_MODE == 999) {
                            newWindow.document.write("Entered Kd_LABDAY (incl. Qf, mL/min) = " + "<b>" + MULTIPURPOSE_euro.toString() + "</b>" + "<br>")
                        } else {
                            newWindow.document.write("Calculated Kd_LABDAY (incl. Qf and HDF, mL/min) = " + "<b>" + KTOT_LABDAY_euro.toString() + "</b>" + "<br>")
                        }
                        newWindow.document.write("Kdif (mL/min) = " + "<b>" + KDIF_euro.toString() + "</b>" + "<br>")
                        if (SPECMODE == "1" && HDF == "1") newWindow.document.write("<b><small>" + "This KDIF will be internally adjusted downward for dilution when HDFPREDIL is present." + "</b></small>" + "<br>")

                        newWindow.document.write("Single-pool Kt/V = " + "<b>" + KTV1PA_euro.toString() + "</b>" + "<br>")

                        if (BUNUNITS == 'mg/dl') {
                            newWindow.document.write("G_1_pool (mg/min) = " + "<b>" + G1P_euro.toString() + "</b>" + "<br>")
                        }
                        if (BUNUNITS == 'mmol/l') {
                            newWindow.document.write("G_1_pool (mmol/min) = " + "<b>" + G1P_28_euro.toString() + "</b>" + "<br>")
                        }

                        newWindow.document.write("PCRn_1_pool (g/kg/day) = " + "<b>" + PCRN1P_euro.toString() + "</b>" + "<br>")
                        newWindow.document.write("V_1_pool (liters) = " + "<b>" + V1PL_euro.toString() + "</b>" + "<br>" + "<br>")
                        newWindow.document.write("<I>Two-pool and equilibrated modeling outputs:</I><BR>")
                        newWindow.document.write("Equilibrated Kt/V = " + "<b>" + MEKTV_euro.toString() + "</b>" + "<br>")
                        newWindow.document.write("Kc (mL/min) = " + "<b>" + Kc_euro.toString() + "</b>" + "<br>" + "<br>")

                        if (BUNUNITS == 'mg/dl') {
                            newWindow.document.write("G_2_pool (mg/min) = " + "<b>" + G2P_euro.toString() + "</b>" + "<br>")

                            newWindow.document.write("PCRn_2_pool (g/kg/day) = " + "<b>" + PCRN2P_euro.toString() + "</b>" + "<br>")
                            newWindow.document.write("V_2_pool (liters) = " + "<b>" + V2PL_euro.toString() + "</b>" + "<br>")
                            newWindow.document.write("TAC_whole body UN (water x 0.93 in mg/dL) = " + "<b>" + TTACw_plasmafied_euro.toString() + "</b>" + "<br>")
                            newWindow.document.write("Peak BUN (whole body) (water x 0.93 in mg/dL) = " + "<b>" + MAXPREMGDLw_euro.toString() + "</b>" + "<br>" + "<br>")

                        }
                        if (BUNUNITS == 'mmol/l') {
                            newWindow.document.write("G_2_pool (mmol/min) = " + "<b>" + G2P_28_euro.toString() + "</b>" + "<br>")
                            newWindow.document.write("PCRn_2_pool (g/kg/day) = " + "<b>" + PCRN2P_euro.toString() + "</b>" + "<br>")
                            newWindow.document.write("V_2_pool (liters) = " + "<b>" + V2PL_euro.toString() + "</b>" + "<br>")
                            newWindow.document.write("TAC_whole body UN (water x 0.93 in mmol/L) = " + "<b>" + TTACw_plasmafied_28_euro.toString() + "</b>" + "<br>")
                            newWindow.document.write("Peak BUN (whole body) (water x 0.93 in mmol/L) = " + "<b>" + MAXPREMGDLw_28_euro.toString() + "</b>" + "<br>" + "<br>")


                        }


                        newWindow.document.write("<I>Continuous equivalent clearances:</I><BR>")
                        newWindow.document.write("Dialysis_stdKt/V = " + "<b>" + DweeklyKt_V_maxw_euro.toString() + "</b>" + "<br>")
                        newWindow.document.write("Original stdKt/V (with compressed Kru) = " + "<b>" + weeklyKt_V_maxw_euro.toString() + "</b>" + "<br>")
                        newWindow.document.write("Total stdKt/V (with 100% Kru)= " + "<b>" + FULLKRU_stdKt_V_euro.toString() + "</b>" + "<br>" + "<br>")
                        newWindow.document.write("Casino EKRU (mL/min)= " + "<b>" + EKRUave_euro.toString() + "</b>" + "<br>" + "<br>")
                        newWindow.document.write("<I>Residual renal clearances:</I><BR>")
                        if (KRUPS == 999) {
                            newWindow.document.write("Kru from urine collection (mL/min) = " + "<b>" + NEWKRU_euro.toString() + "</b>" + "<br>")
                            newWindow.document.write("BUN during urine collection period = " + "<b>" + (93 * TACBUN_COL_euro).toString() + "</b>" + " mg/dL" + "<br>" + "<br>")
                        } else {
                            newWindow.document.write("Kru as entered (mL/min) = " + "<b>" + KRUPS_euro.toString() + "</b>" + "<br>" + "<br>")
                        }
                        newWindow.document.write("<I>Anthropometry-related outputs:</I><BR>")
                        if (FAMPUTW > 0) {
                            newWindow.document.write("<I>Interpret with special caution in patients with amputations.</I><br>")
                        }
                        if (ANTHRO == 'y') {
                            newWindow.document.write("Surface area (Dubois or GG) = " + "<b>" + SA_euro.toString() + "</b>" + "<br>")
                            newWindow.document.write("V anthropometric (Vant, Watson or Morg) = " + "<b>" + VANT_euro.toString() + "</b>" + "<br>")
                            newWindow.document.write("Volume Ratio (Modeled /Anthropometric) = " + "<b>" + VRATDATA_euro.toString() + "</b>" + "<br>")
                            newWindow.document.write("Vant to Surface Area Ratio = " + "<b>" + VTOSRATIO_euro.toString() + "</b>" + "<br>" + "<br>")
                            newWindow.document.write("<I>SA-normalized adequacy values (experimental):</I><BR>")
                            newWindow.document.write("Vant/SA-normalized Dialysis_stdKt/V = " + "<b>" + D_SANSTDKTV_euro.toString() + "</b>" + "<br>")
                            //newWindow.document.write("Vant/SA-normalized stdKt/V (with Kru) = "+"<b>"+SANSTDKTV_euro.toString()+"</b>"+"<br>")
                            //newWindow.document.write("Dialysis_stdKt/S x 0.001  = "+"<b>"+D_weeklyKt_S_maxw_euro.toString()+"</b>"+"<br>")
                            //newWindow.document.write("stdKt/S x 0.001  = "+"<b>"+weeklyKt_S_maxw_euro.toString()+"</b>"+"<br>")
                            newWindow.document.write("SA-normalized Total stdKt/V (with 100% Kru) = " + "<b>" + SAN_FULLKRU_TSTDKTV_euro.toString() + "</b>" + "<br>")
                        } else {
                            newWindow.document.write("Vant or S not calculable" + "<br>")
                        }

                        newWindow.document.write("</BLOCKQUOTE><br>")
                        newWindow.document.write("</td>")
                        newWindow.document.write("</tr>")
                        newWindow.document.write("</table>")
                        newWindow.document.write("<HR>")
                        newWindow.document.write("<HR>")
                        newWindow.document.write("</BLOCKQUOTE>")
                        newWindow.document.write("<P CLASS=\"pagebreakhere\">")
                    } // end if SEP=comma


                } // end if report is yes.




                /*  Closing off the batchwindow and newWindow. */



                /* PROGRESS ALERTER POPUP WINDOW.   -------------------*/
                /* When processing files of many rows, it is good to know that the program is working, rather than stalled.  The current value
                is set to 100 rows.  An alert box will pop up every 100 rows.  You can change this if desired.  When the job is finished, the little
                popup window will alert with a -job finished - message. */

                if ((ijk != 0) && (ijk % (ALERTNUM - 1) == 0)) {
                    answer = confirm((ijk + 1).toString() + " patients processed. Continue ?")
                    if (!answer) break
                }

            }

            batchWindow.document.write("</table>")
            batchWindow.document.write("</body>")
            batchWindow.document.write("</html>")
            batchWindow.document.close();
            newWindow.document.write("</BLOCKQUOTE>")
            newWindow.document.write("</body>")
            newWindow.document.write("</html>")
            newWindow.document.close();
            alert("Job finished")

        }  // both this one and the one after the progress alert seem to be needed.

        /* END PROGRESS ALERTER POPUP WINDOW.   -------------------*/





        /* START FUNCTION Lab day name assignment.
        This little function just assigns lab day names based on the numeric input.
        */

        function Lab_Day(index) {
            if (index == 1) { LABDAY = "Mon"; }
            if (index == 2) { LABDAY = "Tues"; }
            if (index == 3) { LABDAY = "Wed"; }
            if (index == 4) { LABDAY = "Thurs"; }
            if (index == 5) { LABDAY = "Fri"; }
            if (index == 6) { LABDAY = "Sat"; }
            if (index == 0) { LABDAY = "Sun"; }
        }

        /* END FUNCTION : Lab day name assignment */

        /* FUNCTION: DaysInFebruary */
        function daysInFebruary(year) {
            // February has 29 days in any year evenly divisible by four,
            // EXCEPT for centurial years which are not also divisible by 400.
            return (((year % 4 == 0) && ((!(year % 100 == 0)) || (year % 400 == 0))) ? 29 : 28);
        }
        /* END FUNCTION*/

        /* FUNCTION : GetMonthNumber */
        function getMonthNumber(mon) {
            montest = mon.toLowerCase()
            if (montest == "jan") { return 1 }
            if (montest == "feb") { return 2 }
            if (montest == "mar") { return 3 }
            if (montest == "apr") { return 4 }
            if (montest == "may") { return 5 }
            if (montest == "jun") { return 6 }
            if (montest == "jul") { return 7 }
            if (montest == "aug") { return 8 }
            if (montest == "sep") { return 9 }
            if (montest == "oct") { return 10 }
            if (montest == "nov") { return 11 }
            if (montest == "dec") { return 12 }
            return 0
        }
        /* END FUNCTION : Clean arrays */

        /* FUNCTION : Clean arrays */

        function clean_arrays() {


            /* changes made Aug 29th 2016*/
            //while(ORIG_RECORDS.length>0){    ORIG_RECORDS.pop();  }
            //while(RECORDS.length>0){    RECORDS.pop();  }


            while (CPOST.length > 0) {
                CPOST.pop();
            }

            while (CPRE.length > 0) {
                CPRE.pop();
            }

            while (SCPRE.length > 0) {
                SCPRE.pop();
            }


            while (CPREw.length > 0) {
                CPREw.pop();
            }

            while (CPOSTw.length > 0) {
                CPOSTw.pop();
            }

            while (DCPOST.length > 0) {
                DCPOST.pop();
            }

            while (DCPRE.length > 0) {
                DCPRE.pop();
            }

            while (DCPREw.length > 0) {
                DCPREw.pop();
            }

            while (DCPOSTw.length > 0) {
                DCPOSTw.pop();
            }


            while (VPOST_I.length > 0) {
                VPOST_I.pop();
            }

            while (Concentration.length > 0) {
                Concentration.pop();
            }

            while (DConcentration.length > 0) {
                DConcentration.pop();
            }


            while (WEEK_TIME.length > 0) {
                WEEK_TIME.pop();
            }

            while (DWEEK_TIME.length > 0) {
                DWEEK_TIME.pop();
            }


            while (Cw.length > 0) {
                Cw.pop();
            }

            while (DCw.length > 0) {
                DCw.pop();
            }
        }
