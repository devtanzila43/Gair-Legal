import React from 'react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { TeamCard } from '../components/sections/TeamCard';
export function TeamPage() {
  const teamMembers = [
  {
    name: 'Sarah Gair',
    role: 'Principal',
    location: 'Northern Beaches',
    specialisation: 'Workers Compensation & Common Law',
    imageUrl:
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    email: 'sarah.gair@gairlegal.com.au',
    linkedin: '#'
  },
  {
    name: 'James Wilson',
    role: 'Partner',
    location: 'Sydney',
    specialisation: 'Public Liability & Litigation',
    imageUrl:
    'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    email: 'james.wilson@gairlegal.com.au',
    linkedin: '#'
  },
  {
    name: 'Elena Rodriguez',
    role: 'Special Counsel',
    location: 'Melbourne',
    specialisation: 'Employment Law & WHS',
    imageUrl:
    'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    email: 'elena.rodriguez@gairlegal.com.au',
    linkedin: '#'
  },
  {
    name: 'Michael Chang',
    role: 'Senior Associate',
    location: 'Newcastle',
    specialisation: 'Motor Vehicle & CTP',
    imageUrl:
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    email: 'michael.chang@gairlegal.com.au',
    linkedin: '#'
  },
  {
    name: 'Rebecca Thompson',
    role: 'Senior Associate',
    location: 'Northern Beaches',
    specialisation: 'Work Injury Damages',
    imageUrl:
    'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxAQEBAQEBAVEBAVDRYbEBUVDRsIFQ4WIB0iIiAdHx8kKDQsJCYxJx8fLTMtMT1AMENDIys1TT8uNzQ2MC0BCgoKDQ0OFRAOFSsZFhk3KzctNzc3Ny0tNzc3KysrLTctNy0rLSstKy0tNysrLS0tKystKystKysrKystLSsrK//AABEIAMgAyAMBIgACEQEDEQH/xAAcAAACAgMBAQAAAAAAAAAAAAAFBgMEAAEHAgj/xAA9EAABAwMDAQYEBAQFAwUAAAABAgMRAAQhBRIxQQYTIlFhcTKBkaEjQlKxBxTB8ENi0eHxM2OSFVNygqL/xAAZAQADAQEBAAAAAAAAAAAAAAACAwQBAAX/xAAkEQACAgICAgIDAQEAAAAAAAAAAQIRAyESMQRBUWEiMoETFP/aAAwDAQACEQMRAD8A8LTk+5rQTU6xk+9aivaPJIgit7Kl21uK44i2VPbWinFBKAVGvTLJUoJHJpx0phDKQAPF1NIzZljX2OxYub+gQz2OUqFLcj/KKY9O0RDPw1Iw/uJPSYFX0L5rzJzc3bL4wUVSI37RC07VCR9aQtZ0lbK1EJOycHmK6QnNeX7ZKwQRI+tHhyvGwcuNTRybbWttH+0WjFhW5I8BP/jQbbXqQmpK0edKLi6ZDFZtqXbWbaIEi21rbUsVoxXWdRGU1rZXsEHg16iuOoh2VrZUxFRLdSOTW2cedlaKKkCgRM1Et9IzNZZtGba1tr0l1J4Ir3FddnEO2t1IRWq04srGT71rbUixk+9ZFYYeNtbivcVkVhpSf1IsrEZNFGNYWUhRP5CSPWl65tO9dlSwlI9aLsM2wEFZUTgAZrzs8k5F+FVEYNMuFQ1nlBKveids+vaJOe8z7TQyzvbYdD4U5McUTY1C2gHgE4xUo8IW1wsFU8flq2bhXlVNq7tyYmDHtVptxlXC/vXHEd+2Hm1II6Vz95opUUnkGK6T3YEkLHrJiuXdp9YQl5wMw4Z5GUzVXjZVC1IRnxuVUeyP74qFVwJgEf8AlFLbrlw6cnHkDsqw3p2wBS1EecndRy81LpAx8Nvth3f9KXtTvCFkpVW3r4NcEqTOOtRMOsuHIgnzEihn5XKOgl4rTPFrfqHimSenFXGddAwv5VDfadiUfalxxxQVCsQanXk5I9Gywr2NzusiMDJoTf6gQcmD1HNBkXecGay4O7J5on5UmtgrCkEDrRCYBqonUjkA4PrQe5mfKKgbuM45pbyTfsNQQfY1FYODgGmjS9TDifEQDSPbK6/WrQugI2nNHizyg9sCeNSH9CwrgzWqXtI1LbE9TWV6MM8ZKyaWNpjirk+9aqZScn3rQTTRZHFCtdvAhO0GFGjUUu9qmh4VdaXlbUXQeNJyVg62vAJkbpTGc0QZ1gju4QJR96AA8+1EdMtS662gHlFea18l9hhrX1jfCBCuatta47tQktiJ8PSaraVpUsXSVJJWlR2mKLKtSWLNQQZC07vDQOgtltnWHCsSxkJ+tXW9UTtUVMlIBkniK9Ntn+bJ2+HucYxNJvanWyQbZJwFkuEY3GeKGgkW9Z7QquFFDRKGeFQYLn+1LzzkEhPzPT61luklMAGTgRijNj2eB8SxuMdcAfKlynWiiGNtFCwa/MVJ9/jH71JqVopUbSCJzFNlnpDaR8I+QiribBHRIHypXNjljRy7VUqSQ3wBz0BNasbckiIn5Zp81bQUrlQGQMxigAtWwrafA5PhJhO6jWTQEse7I2kFJCTMHig3aPS8BxIweacf5fckA/EODzUbtsFpKVDB5865TAljtHKAnaSPLrU6FyMmrPaGwWy4UREcH9Q6GqzbUpHnTasjeiFKJkzW0W6BnrWiCJIqNAUZUeByazi2cXQ0AMGtMsiCYz514tVhRiYq3cpCU4VJ61kE09mM9WPxCTWVT3wMYrKOOTiqMqzsCk5PvWBNSKGT71gFezZAQurCASowKXdadQ/t2nir3atZSzumBOaRTqXkDz7VPmm1oow472M1rYtTkg+dMOlvMoO4FKSMCudpvlmQBxXtN45t3R1qN7KejrlrqTQB/FQCTn1okxqLRSPxUY9q48+p1tDbhHhXxV95xbK2kqTO8CMxQUgrZ0rtJr6GLdbiFpLhTCI8RBPWuPJ3LWJySqT1opr9zKktgRHI9ao2YI3L/SMe/ApcnSGwVjXoDCSQeYwKbG2xApW7PogD2prYMxSC1dFlDVWGGQajTVpkVpjIrq3EUr67pIcQYwqMdRNOK6HXLAUCIoJL2jU/TFHSHN7UGQUmP1ERVlYEH+4qvpYCFPDiLhQ+1DX9R2OlJ+E4PtXLYL0Vu1mnBxoOR4kc+qev3pNZcAnziunqbCkCRgpIV7VyfVWy084k8BRAp+KWiPPCnZI8vEjEVScfO3anE81KbhJwfL2qgkZpqbE0T26IJmrDjmM14Qkcg14KpkGl3ZxC9dTAFZWra3JXBGJrKaoJmNpHdFPok+Ic+daFy3+ofWgiF2uwpVO7cczUNv8Ay6HQoSU9QTNWf9H0J/w+yz2ifQ42poZJ+dJitOIGEz4s063TtqZ2pgnivdtcWob2lPi9qVOfLYyEOIkNsEb5EeVG7WzC7JSUpl3fgRJok8q33hQTiMiiel6vbtqB7uB1MUtjELuusH+TtUR4hG4cRVzW7MrNu8B+GhrJ4z0ojq+osOnwpxuniKp9qtdSbdptACEpT4vU0LdI1K2K7rhUta+SBA9zVnuwhLaSQNzsEnGEjP3Na09ACN5z+byk9Kr62vapiRKQ2SfcnJ+1TyduiqCrY1Weq27UAuJn0M0yabqbbhGxU1yJWpNrBCbbeAYKk5zV7TdSXbq3BCkYEhQIkEA/sR9axwdWMjNXR2RL4HPFDH+1zDZIMmDnEV70lffW6XJ+JNK2v3KWifACoqhICN5UaXbsbSoZGe2jTmEMuK9kzUytdT+dtxv1UmRXP7TtEtBIU263CtshoLG7MCOeh+lNGiawLlMEpWk4kCPqDxXTUl2jIcX0wXqFzsuX0g4UQoeuKFvNl1cjmc1b7VWxauGFDKVeD68UYsrANJU4sfkpfKjZI2hzBHVMH/X+tI38QdO2rDqeFZPvTbYuy+ZyCMjmak7T6SXrZaAJUBKPWOlMxOpCM0bicedTI5yKxh4iBj1q9bWpIWqJSkVCtgJTMZPFXKLWyBv0TubFLTHlwKiWiFxFVkJIUD9+KvNoIO5Zk0Mmv6cGtOt0KTu9KyqSb1zu9iYA84rKdHJFIW4tjS4ElRH+Y1pSQKtX1qpCSsJyZiq+lNOupO5MmuGE7aBE1puCSKhcU4lwJCTt60Qu7VaG9wTkjFaCV3QE1btbVLiFeYTIFeOzlkt4kOCD0pq7PaaElwESYIrG9BREVmN0ExUHapAUplKOsA0UvLOHlJKf8WPlNeu2CG23EEQCECfQ/wDFTzfyOgtggHKUDpBP9KLO6a064G1CfwAPuaE6SkqUCeZk+n9iiuj3IVdOz+VQT5xAE/eak3dlsEuiYdmlNgJSlKkc+H8P6iodTsUpbS1tAO+QJnbiP2xTc7dJSmSYEUtWqxdXII+BJkf5oo1J/Ibxx9IbdKt+7ZQgYASMVU1exLsFISFDg/AfrRhDZSBIwU4qvd3bbcFwQk/m6D3oHaYdCxa6JCipbYKiqZ3BcH0o7pehNNyUthMmTAiiVshtUFKgQauqAAwa58pdsxJLpCt2jsUrXbSMC4BPyBP9Kr9o3pQUJ5LZ4+dTdrbvaWo/UTVZtrvY6kCR1kUm6Zsl7K3Zi3Didx+IfKij74SYPAIrwbf+V/ET8J+IVQS5vUscgjH70a+RL2Jna22/lFOpQnwOL3JA/JPIpZYcCl7jhI4p/wC21i48loIHiEST5UlP6SpqSrKfPpNenBtwTPNyJKTRXcIKsVKFBSapBJSDHFWkEwIGKnlF3ZxisdcVlR3Kciayus47k8hoNAORhVR2LDQcBQRsIzQ7XbJzui6kzGYqr2acU6gpJg/SqLNDT7dsVLSCN3Sp3Cyhkd4RikXV7xdtchJPh586Fa1rinVBQV4egmhlOjjpVo8wXEqbcSRHANWLLVmWVOqWsAbvOuL2eqKQuQY8s1Dc6q8CqVGCfPrQLJboyzof/qiV3D7ilAomWwMn50va1cF1YUeN0+dUNCnuyomSo88Y86nt1d66UjgdT+UDk0M3odiW7C2mqDTTry+EJ6/4i+QkfuaXuyt6sOLJMqU4Sfc5q3qlwXB3SMISISPMnkn14oFpV0E3LiR+qR6xSoq0ynlUkPGrXLik7ZhMZ8zQfTXXmHApuTnjmaL61a96ylSFFJKJSRQTs7auLWW3He6dCvDuwFjMEV0VaGSex+snLi5SAS6zKcx+H96PMadDex1RdxBKvESKF6f2fu4g3cDuwUwmTPlU19pr7YzeqGcSQOntQ8GN5RfTKLjLtkvwErtycdS1/tRpq6KgKA2jN7tUq4cStuTsGzYop8zR5hIAAHlSZOnQS6Er+Il+WVNOchKsjzFFezV2hYSpJlBynrt9KVf4rvg92jzX9qGdiNXLDiWlnwEgTzto+FwsTKf5Udg1W1C2iOhT74pd0OyUSAeUlU0fYu/yKz+xn/UVKw0lvcfSsQDFHtgstoG3GDPTExSTrOqNuBtpIIAEq9aaP4iPyEhPOwZ9JJP9K5utZUoq+XlV2KdQogyxudlu52qA24E/WpmLQqAJMDpVdEb0BJkAeKilus7tu0HyzRpchb0WLPTG1GFnmsq6m1QPETt9JrKaopehbbOo3KUqYUiRkRzSwwU2bTiiQY61Lq6O5G8k7ZzmqSGW7hlZnBSfWaRRSc61zVy+4tSjPlQdu4znHkKl1fYhxSRGFEYoeSZn6UHAEKNOAncDU1213iQE/EVYHOapWrSsHFFNIkvT0SMilvTtGJW6C1ykMshAPigbjUWjL8J81rUCfQAY+/2rxfEqk1L2bRv3J/M27Mf5VCD9wn60ttu2y6KSpEr7BSlS/KST6UhtvqS53g53T5V2l/SN9s6mPEpsx+4rj+qW2xRHr7UeCVqjMyp2joOiaiH7cJB4V4fY8j61as293hW33ienmK592X1MsPJBPgUoT6GuzWDSVK3JAhUEfOukuLG4Z8jenOLEAKeAiI3lWPLJovbWwUoKIJ/+R3mp7VhOMVbaKYmIA88Utt0Pcl6RFcoBTniqL74bSVExiodU1ltJicDoMyaVdcfefH6UeXU0qrZl0hM7WagLi6knwgwioLS0XujzTj1IobryClwe+KZOzd2hxGxw56K4IPT+/SqWvx0SKX5OzoXZa4/mWAD/ANRvwq+WUn6Y+VF7tZDY8+DS32ZuUsulYMIXhwfpI/5mnG4ZDjagOZkVMNZz7tpYqcty4kElKYPnEia52lQPP1GK7+1ZApIUMFORzXDe0tgLa5eaAhKVHb1xyKpxO40SZo07ImLhDaSNoV61KxcdYPvVWzbQUmT7VO2shMAYpsXQhhCyUVmFEkH51lV2VAZ3R5xWU1SQFHW+1jAVZOSJPSuUXmrPstd2klAjyinLWtaceJQlwJSJJHM0svO2ylD+Y3E+URQpDmIiyVKJJyTk1PbhJ8JOehp3d/8ATCAEtZ9oqm/oFqvKCUE+tc1YNC4lRQU5BFEdGuQXzGApB+Z/sUOvLYMuFBO8edW9HvmULSCnM8+VLcDY6YcdTmOkVY7JNEXwEeEpO/piOfrFRXog/wD1NFtKR3ZKv8R0gJH6Uef9+VI6RYtsdwuBB9Pka4Zr43Pun8ocUB7TXabt0BuTzJUfQDNcd1r4iepUZocHYWXoX1infsp2wdbHdrG6Bgzk0mlMnHyonpVuUrj0qudNbJ8bado6lZdtST8Bq+7q9zcjagd2DyeTSXplsQsCn7S0QBNRy0WxbaKun6EQoqcO49OpqHtLfMWyIVzGEgSaZHnghsq4gVx7tBdKfeWvJhWOuKGMbds2UqQF1S6Dyy4EkCcTXrSZ3Y6q+lW27EKJQBMiQPOav2mmBqEzK1GEgZiepqlSVUSuLuwnodyT3rU5Ujcj3H9j6V0LszqW5KQrmI/2pAVYKZckYKUgH35po0GHklTZhY+NB86mnp2hy2qY7OYBHSMelcX/AIlqSLxUjJaSeK6hb6iqEoXnw+AnmPI+1ca7bah3126cQFkJ9hinYtk2fSArS/pTHYWBcZU5MAUuMiaebNKEaYsgkuHpzTSdC9sAOOOtZQpLyyDIOOOlZS3BmnQLvSbZhbyVPEqTO4HpXP8AV7kqXIVI3Qnpiuna5qDDjjjhY3SIMihtv2eZfSFloDyFVRCbEfSPE+EqONs07aLo7b7iUFRAIPpV+00FhDzY7rJxgTinNGlNMhbiEgFKMdK72Z6ONaxpaUPONbgSlZEnkiruj9nWHQD4ioHJSndFDu0Fk6p9y46KXMUa0DUHmW4DewEZVis41s7+Et22hKytWQkQkcbzVvSlkHvl/GfhHG2h4cBVvXn9KeKlcvQgblc9E8VDN29F0FS2H7p9S0FIPKc+cVzy50x15ZWE7WhwTgU3Wl7DSlKy45hI/wDbR1P9BVrSrFy8WltIAROMT7k0UG49GSSfYr6J2XK0qdPwp49ajFsEvqTjBIHWuvamyzZW7hiENog9d3+9cstmFuOFceJbmBxgmnPrYqO3oabC0CtpjMUebhJAFRs2wbbBPRNVRdBILijgDHrU72VdHjtRe7W9gOTSZZ2UpcUegojd3Lly7xAnA5q84wlKNpOAZWeZPlXdaBexeUO7daAwS39BRewAS+FETtOOsmg16oqfCvUetF2XwXloPO6U9OAJrpGIZmLMPbozElR/Uo8/vQ+wQ5bPKWniRI5Cp6UY7LCARMgkz096L3WmBcQOVScdOlJ5PaGUkDbwyjcARCVHzIETXDtYP4qoM5P1619J6RYxKiPaqHaLsHp94CVs926r/Eb/AAVz+x+Yqzx8bq2Q55W6R86NL4o0i9fDRQkwmKbNX/hDcNEqtnUvpHCSO5X/AKGlHU+zt2wSHkLbjzSQPrxTnibeidVewYLtUEESSeayvX8iofmrKL/L6DtfJ14EoHdEJXzmtd84JAhIHSgirsBRhWZP5q8m6J/N/wDqsphcg2xqykLkwTU+udqvw/wx4jz1pZLgPKh9a8LdbHKh9ZrQbBF1drWTMwTxEVfU4QwCs5iY4jyq3Z926TEEASetVdaVMD1rsjqFmw3KgewSc/SpnbE933q8guCZ/NHT7VbtrcJQhSuAoT05BFSXjveBtpPQ7j0yeP61BZfRFatFZA5KjXXOyejhlqcAlOT19qU+xWjBbgcUPCkY9aftTvkWts46swlCCVdOOlOxRvbEZpVpCR23vEOui1GUtwpY5Clnj6DPzqpY6chras8k5pZ7N3a7p124X+d4qjmM8U2XSVKRCYnpOKHJ3Q7Clxsi1S8KvCOKC3KiU546Cjl7tVCtoQdoBCTuFLOp3MTHQViQUmV3r8MiE/8AUPxH9A/1qrcaipeAISkwlPFDFAqCiTJJM9at26QoSOufnXOIKZatGty0+lTraKilwfFuJHTgwR/flWrEwqI/LirGpwnaEZU014vVRyRQXujX8jD2fvpAExP2p60y6BAQcHiZyTXKtIXtVj4TBB8p/vNPDCVKQFgncmJ64pdVKzXtDsGwkbRxFYkDn6dap2FypxAn4oE0R7oYFenCq0efLsj2YnzqN5hKhsKQqeQRvFS3a4ISOT8xXpKBI9fvRACfrH8PbC4BIQWV/qa/D+2R9qynBZ+L/msreTOpHy5c6ZeeJZSsI3HPAqNmzulCU7iOvpT7qHaBboKCkBIPAFVrntJ3TGwNpA8wM1nI2hCd74GCTPvWm7d1fJMepohcaghap258gKvaVbF5wACEjKukCmJWA3QX7P2ZaayMqVJnmK9PILhSY5VFErngx5VJpzaISIKlAZ6CaT5DSjQ3Am5WQ6nbQ0lsckpKvQCotBtN/eOeb2xHyGf3NFNVt1FE8Tx0Kz/pVzs/p+3u2k8IHiIzKjk1563pF7fHY46BaBtviP60k/xs1wNsNWaD4nTuczwgHH1P7V0YQ23OAAMyIgV819tdcN9evPySjdtaHMIHH+vzq+EaRDKVuxy7EW+23QepE0zqVAoT2Yb22zQ/7Y/aiTpqWW2XQ1FFHUX8GldyVriCZMYzR3UTz1oj2Z0aPxVp8OYJED1pkY2qF5JVsS12m1UcA8H1qG2T3bhQcAnHSJroev6Q2sggBIUMdINLGsaUS2FxC0ghXuKXJ06ZsNq0QrZKdrg84PTNeWUS4sHJMH+lXdNPesweVI+ih1+33qzY2vibWeQYV6jqKTY0isbfaUyOMH1H9zT1obZAg9MH/MOh/v1oGzaguLAHGfciJ/ejlovZJ8hB/v60DezfQy2DWzaekx50RCgST0AofavApn0mpH1HalI5JzBgxXoYn+J5+RbNIG5W4zk+H0FWD8XBwnzmvCeRiMe9anJiePeKcLI3FYOYz1ETWVpUQATyqsrDj59Zd3OuJPAVUWpPN7Snkkcc1lZRRVs5sAoZA9Kc9AtO4Z3L5Xk5ggdKyspktLQCVvZ774uq2p/4FMFm43bp47xyOJgA+tZWV5k5OT2ejCKS0aC1rV3jh3LPwDhKfYU59m7DY2kwdysk1lZTMKViszdUBP4va8bayU0hUOuq2JzBCfzH6Y+dcBQJIHmaysqr0TnZbMhDaR5ACplLkVqsqN9l66KuisG7fhIlCTkzG7ziums2CdgbAwBkRtrKyqILRHkbbFPtd+EEngBX3qpcpDjQV0UhJ+cVlZUnkdlPj9C3oydpSP8Auq+8UTWkoLkchW4e2KyspL7HroJtvbVocHwqUmfng/0NE7kwVjzaUR8v+aysoTgzoayppB9M0QaG5ZM+1ZWV6GD9UQZf2ZMg5JJ+2a8pTgyQc1lZThRtQ4ET96ysrK04/9k=',
    email: 'rebecca.thompson@gairlegal.com.au',
    linkedin: '#'
  },
  {
    name: 'David Wright',
    role: 'Associate',
    location: 'Chatswood',
    specialisation: 'Workers Compensation',
    imageUrl:
    'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    email: 'david.wright@gairlegal.com.au',
    linkedin: '#'
  },
  {
    name: 'Jennifer Lee',
    role: 'Associate',
    location: 'Melbourne',
    specialisation: 'Public Liability',
    imageUrl:
    'https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    email: 'jennifer.lee@gairlegal.com.au',
    linkedin: '#'
  },
  {
    name: 'Robert Chen',
    role: 'Solicitor',
    location: 'Sydney',
    specialisation: 'General Insurance',
    imageUrl:
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    email: 'robert.chen@gairlegal.com.au',
    linkedin: '#'
  }];

  return (
    <div className="pt-20">
      {/* Hero */}
      <div className="bg-navy-deep text-white py-20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Team</h1>
          <p className="text-xl text-slate-300">
            Experienced, dedicated, and accessible. Meet the professionals who
            deliver our promise of excellence.
          </p>
        </div>
      </div>

      {/* Team Grid */}
      <section className="py-20 bg-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) =>
            <TeamCard key={index} {...member} />
            )}
          </div>
        </div>
      </section>

      {/* Join Us CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <SectionHeading title="Join Our Team" centered />
          <p className="text-lg text-steel mb-8">
            We are always looking for talented individuals who share our values
            and commitment to excellence. If you are interested in a career at
            Gair Legal, we would love to hear from you.
          </p>
          <a href="mailto:careers@gairlegal.com.au" className="inline-block">
            <button className="bg-navy-deep text-white px-8 py-3 rounded-md font-medium hover:bg-navy-mid transition-colors">
              View Career Opportunities
            </button>
          </a>
        </div>
      </section>
    </div>);

}